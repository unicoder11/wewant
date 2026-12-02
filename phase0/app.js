(() => {
  const fmtNumber = (n) =>
    new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 }).format(n);

  const fmtMoney = (cents) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(cents / 100);

  const fmtLiters = (n, unitLabel = "litros") =>
    `${fmtNumber(n)} ${unitLabel}`;

  const qs = new URLSearchParams(location.search);
  const ref = qs.get("ref") || "";

  function priceAtVolume(tiers, volume) {
    let current = tiers[0];
    for (const t of tiers) {
      if (volume >= t.minVolume) current = t;
    }
    return current;
  }

  function nextTier(tiers, volume) {
    return tiers.find((t) => t.minVolume > volume) || null;
  }

  function pad(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function whatsappUrl(number, text) {
    const digits = String(number || "").replace(/\D/g, "");
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  }

  function brandHtml(name) {
    return String(name || "wewant").replace(/want$/i, "<span>want</span>");
  }

  function showToast(message) {
    let el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("is-on");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("is-on"), 3600);
  }

  function renderCountdown(root, closesAt) {
    if (!root) return;
    const days = root.querySelector("[data-days]");
    const hours = root.querySelector("[data-hours]");
    const minutes = root.querySelector("[data-minutes]");
    if (!days || !hours || !minutes) return;

    const tick = () => {
      const end = new Date(closesAt).getTime();
      const diff = Math.max(0, end - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      days.textContent = pad(d);
      hours.textContent = pad(h);
      minutes.textContent = pad(m);
    };
    tick();
    setInterval(tick, 30000);
  }

  function renderTiers(container, tiers, volume) {
    if (!container) return;
    const maxH = 110;
    const maxVol = Math.max(...tiers.map((t) => t.minVolume));
    const active = priceAtVolume(tiers, volume);

    container.innerHTML = tiers
      .map((t) => {
        const h = Math.max(36, Math.round((t.minVolume / maxVol) * maxH));
        const label =
          t.label ||
          (t.minVolume >= 1000
            ? `${fmtNumber(Math.round(t.minVolume / 1000))} mil`
            : fmtNumber(t.minVolume));
        const isActive = t.minVolume === active.minVolume;
        return `<div class="tier${isActive ? " is-active" : ""}">
          <div class="tier-price">${fmtMoney(t.unitPriceCents)}</div>
          <div class="tier-bar" style="height:${h}px"></div>
          <div class="tier-vol">${label}</div>
        </div>`;
      })
      .join("");
  }

  function renderSocialProof(container, items) {
    if (!container) return;
    if (!items?.length) {
      container.closest("section")?.setAttribute("hidden", "");
      return;
    }
    container.innerHTML = items
      .map(
        (item) => `<li>
          <strong>${item.name}${item.city ? ` · ${item.city}` : ""}</strong>
          <span>${fmtNumber(item.qty)} L</span>
        </li>`
      )
      .join("");
  }

  function renderRules(container, rules) {
    if (!container) return;
    if (!rules?.length) {
      container.closest("section")?.setAttribute("hidden", "");
      return;
    }
    container.innerHTML = rules.map((r) => `<li>${r}</li>`).join("");
  }

  function setTextAll(selector, text) {
    document.querySelectorAll(selector).forEach((el) => {
      el.textContent = text;
    });
  }

  function setHtmlAll(selector, html) {
    document.querySelectorAll(selector).forEach((el) => {
      el.innerHTML = html;
    });
  }

  function updateEconomics(data, volume, ticketLiters) {
    const tier = priceAtVolume(data.tiers, volume);
    const next = nextTier(data.tiers, volume);
    const prevFloor = [...data.tiers]
      .reverse()
      .find((t) => t.minVolume <= volume);
    const savingsPct =
      ((data.referencePriceCents - tier.unitPriceCents) /
        data.referencePriceCents) *
      100;
    const collective =
      ((data.referencePriceCents - tier.unitPriceCents) * volume) / 100;
    const ticket = Math.max(
      1,
      Number(ticketLiters) || data.typicalOrderLiters || 80
    );
    const ticketSavings =
      ((data.referencePriceCents - tier.unitPriceCents) * ticket) / 100;

    const nextText = next
      ? `Faltam ${fmtNumber(next.minVolume - volume)} ${data.unitLabel} para o próximo desconto`
      : "Melhor faixa da tabela atingida.";

    const priceHtml = `${fmtMoney(tier.unitPriceCents)}<small>Preço coletivo por ${data.unit === "L" ? "litro" : "unidade"}</small>`;

    setHtmlAll("[data-price-now]", priceHtml);
    setHtmlAll("[data-price-now-secondary]", priceHtml);
    setTextAll("[data-next-tier]", nextText);
    setTextAll("[data-next-tier-secondary]", nextText);

    const nextFill = document.querySelector("[data-next-fill]");
    if (nextFill) {
      if (!next) {
        nextFill.style.width = "100%";
      } else {
        const start = prevFloor ? prevFloor.minVolume : data.tiers[0].minVolume;
        const span = Math.max(1, next.minVolume - start);
        const p = Math.min(100, Math.max(0, ((volume - start) / span) * 100));
        nextFill.style.width = `${p}%`;
      }
    }

    const volumeBig = document.querySelector("[data-volume-big]");
    const pctEl = document.querySelector("[data-savings-pct]");
    const colEl = document.querySelector("[data-savings-collective]");
    const ticketEl = document.querySelector("[data-savings-ticket]");
    const fill = document.querySelector("[data-progress-fill]");
    const pctGoal = document.querySelector("[data-progress-pct]");
    const goalMeta = document.querySelector("[data-goal]");
    const demand = document.querySelector("[data-demand]");
    const establishments = document.querySelector("[data-establishments]");

    if (volumeBig) volumeBig.textContent = fmtLiters(volume, data.unitLabel);
    if (pctEl) pctEl.textContent = `${savingsPct.toFixed(1).replace(".", ",")}%`;
    if (colEl) colEl.textContent = fmtMoney(Math.round(collective * 100));
    if (ticketEl) ticketEl.textContent = fmtMoney(Math.round(ticketSavings * 100));
    if (fill && data.goal) {
      const p = Math.min(100, (volume / data.goal) * 100);
      fill.style.width = `${p}%`;
      if (pctGoal) pctGoal.textContent = `${p.toFixed(2).replace(".", ",")}%`;
    }
    if (goalMeta) {
      goalMeta.textContent = `Meta inicial: ${fmtNumber(data.goal)} ${data.unitLabel}`;
    }
    if (demand) {
      demand.textContent = fmtLiters(volume, data.unitLabel).replace(
        ` ${data.unitLabel}`,
        ` ${data.unit}`
      );
    }
    if (establishments) {
      establishments.textContent = fmtNumber(data.establishments);
    }

    renderTiers(document.querySelector("[data-tiers]"), data.tiers, volume);
  }

  function wireStickyCta() {
    const sticky = document.querySelector("[data-sticky-cta]");
    const heroCta = document.querySelector(".cta-hero");
    if (!sticky || !heroCta) return;

    const sync = () => {
      if (window.matchMedia("(min-width: 880px)").matches) {
        sticky.classList.remove("is-on");
        return;
      }
      const rect = heroCta.getBoundingClientRect();
      const past = rect.bottom < 12;
      sticky.classList.toggle("is-on", past);
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
  }

  function wireLanding(data) {
    document.title = `${data.brand} — ${data.title}`;

    const brand = document.querySelector("[data-brand]");
    const banner = document.querySelector("[data-banner]");
    const title = document.querySelector("[data-title]");
    const subtitle = document.querySelector("[data-subtitle]");
    const img = document.querySelector("[data-product-image]");
    const countdownLabel = document.querySelector("[data-countdown-label]");

    if (brand) brand.innerHTML = brandHtml(data.brand);
    if (banner) banner.textContent = data.banner;
    if (title) title.textContent = data.title;
    if (subtitle) subtitle.textContent = data.subtitle;
    if (img) {
      img.src = data.productImage;
      img.alt = data.title;
    }

    const refText = `${fmtMoney(data.referencePriceCents)} / ${data.unit === "L" ? "litro" : "un"}`;
    setTextAll("[data-price-ref]", refText);
    setTextAll("[data-price-ref-secondary]", refText);

    document.querySelectorAll("[data-cta]").forEach((el) => {
      if (
        (el.tagName === "A" || el.tagName === "BUTTON") &&
        el.dataset.role === "join"
      ) {
        el.textContent = data.cta;
      }
    });

    if (countdownLabel) countdownLabel.textContent = data.countdownLabel;

    const proofTitle = document.querySelector(".section-proof h2");
    const proofNote = document.querySelector(".section-proof .section-note");
    if (proofTitle && data.socialProofLabel) {
      proofTitle.textContent = data.socialProofLabel;
    }
    if (proofNote && data.socialProofNote) {
      proofNote.textContent = data.socialProofNote;
    }

    renderSocialProof(
      document.querySelector("[data-social-proof]"),
      data.socialProof
    );
    renderRules(document.querySelector("[data-rules]"), data.rules);

    let volume = data.volume;
    let ticketLiters = data.typicalOrderLiters || 80;
    const ticketInput = document.querySelector("[data-ticket-liters]");
    if (ticketInput) {
      ticketInput.value = String(ticketLiters);
      ticketInput.addEventListener("input", () => {
        ticketLiters = Number(ticketInput.value) || ticketLiters;
        updateEconomics(data, volume, ticketLiters);
      });
    }

    updateEconomics(data, volume, ticketLiters);
    renderCountdown(document.querySelector("[data-countdown]"), data.closesAt);

    const slider = document.querySelector("[data-sim-slider]");
    if (slider) {
      const max = Math.max(data.goal * 6, data.tiers.at(-1).minVolume);
      slider.min = String(data.tiers[0].minVolume);
      slider.max = String(max);
      slider.value = String(volume);
      slider.addEventListener("input", () => {
        volume = Number(slider.value);
        updateEconomics(data, volume, ticketLiters);
      });
    }

    document.querySelectorAll("[data-join-href]").forEach((a) => {
      const url = new URL("participar.html", location.href);
      if (ref) url.searchParams.set("ref", ref);
      a.href = url.pathname.split("/").pop() + url.search;
    });

    const waJoin = document.querySelector("[data-wa-join]");
    if (waJoin) {
      waJoin.href = whatsappUrl(data.whatsapp.number, data.whatsapp.joinText);
    }

    const invite = document.querySelector("[data-invite]");
    if (invite) {
      invite.addEventListener("click", async (e) => {
        e.preventDefault();
        const code = ref || `convite-${Date.now().toString(36)}`;
        const link = new URL(location.href);
        link.hash = "";
        link.searchParams.set("ref", code);
        const text = `${data.whatsapp.inviteText} ${link.toString()}`;
        if (navigator.share) {
          try {
            await navigator.share({
              title: data.title,
              text,
              url: link.toString(),
            });
            return;
          } catch (_) {
            /* fall through */
          }
        }
        window.open(whatsappUrl(data.whatsapp.number, text), "_blank");
      });
    }

    wireStickyCta();
  }

  function onlyDigits(v) {
    return String(v || "").replace(/\D/g, "");
  }

  function maskCnpj(value) {
    const d = onlyDigits(value).slice(0, 14);
    return d
      .replace(/^(\d{2})(\d)/, "$1.$2")
      .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1/$2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }

  function maskPhone(value) {
    const d = onlyDigits(value).slice(0, 11);
    if (d.length <= 10) {
      return d
        .replace(/^(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{4})(\d)/, "$1-$2");
    }
    return d
      .replace(/^(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2");
  }

  function setFormStep(step) {
    document.querySelectorAll("[data-step]").forEach((panel) => {
      const on = panel.dataset.step === String(step);
      panel.hidden = !on;
      if (on) {
        panel.classList.remove("form-panel");
        void panel.offsetWidth;
        panel.classList.add("form-panel");
      }
    });
    document.querySelectorAll("[data-step-indicator]").forEach((el) => {
      el.classList.toggle("is-on", el.dataset.stepIndicator === String(step));
    });
  }

  function updateStepSummary(form) {
    const summary = document.querySelector("[data-step-summary]");
    if (!summary || !form) return;
    const qty = form.quantity.value || "—";
    const phone = form.whatsapp.value || "—";
    const name = form.name.value.trim() || "—";
    summary.textContent = `${name} · ${qty} L · ${phone}`;
  }

  function showFormSuccess(data, payload) {
    const flow = document.querySelector("[data-form-flow]");
    const success = document.querySelector("[data-form-success]");
    const copy = document.querySelector("[data-success-copy]");
    const wa = document.querySelector("[data-success-wa]");
    if (flow) flow.hidden = true;
    if (success) success.hidden = false;
    if (copy) {
      copy.textContent = `Recebemos ${payload.quantity} L de ${payload.establishment}. Em breve falamos no WhatsApp ${payload.whatsapp} para confirmar.`;
    }
    if (wa) {
      wa.href = whatsappUrl(
        data.whatsapp.number,
        `${data.whatsapp.joinText}\n\nJá enviei minha intenção (${payload.quantity} L).`
      );
    }
  }

  function wireForm(data) {
    document.title = `Participar — ${data.title}`;
    const title = document.querySelector("[data-title]");
    const lead = document.querySelector("[data-lead]");
    if (title) title.textContent = data.cta;
    if (lead) {
      lead.textContent =
        "Passo 1: WhatsApp e quantidade. Depois, dados do estabelecimento.";
    }

    const form = document.querySelector("#intent-form");
    const cnpj = document.querySelector("#cnpj");
    const phone = document.querySelector("#whatsapp");
    const refInput = document.querySelector("#ref");
    if (refInput) refInput.value = ref;

    cnpj?.addEventListener("input", () => {
      cnpj.value = maskCnpj(cnpj.value);
    });
    phone?.addEventListener("input", () => {
      phone.value = maskPhone(phone.value);
    });

    setFormStep(1);

    document.querySelector("[data-next-step]")?.addEventListener("click", () => {
      const name = form.name.value.trim();
      const whatsapp = onlyDigits(form.whatsapp.value);
      const quantity = Number(form.quantity.value);
      if (!name) {
        showToast("Informe seu nome.");
        return;
      }
      if (whatsapp.length < 10) {
        showToast("Informe um WhatsApp válido.");
        return;
      }
      if (!quantity || quantity <= 0) {
        showToast("Informe a quantidade desejada.");
        return;
      }
      updateStepSummary(form);
      setFormStep(2);
      form.cnpj?.focus();
    });

    document.querySelector("[data-prev-step]")?.addEventListener("click", () => {
      setFormStep(1);
    });

    const embed = data.googleForm?.embedUrl;
    const embedWrap = document.querySelector("[data-embed]");
    if (embed && embedWrap) {
      embedWrap.classList.add("is-on");
      const iframe = embedWrap.querySelector("iframe");
      if (iframe) iframe.src = embed;
      if (form) form.hidden = true;
      document.querySelector("[data-form-steps]")?.setAttribute("hidden", "");
      document.querySelector("[data-form-flow] .lead")?.setAttribute("hidden", "");
    }

    const waFallback = document.querySelector("[data-wa-fallback]");
    if (waFallback) {
      waFallback.href = whatsappUrl(data.whatsapp.number, data.whatsapp.joinText);
    }

    const finish = (payload) => {
      showFormSuccess(data, {
        ...payload,
        whatsapp: maskPhone(payload.whatsapp),
      });
      showToast("Intenção enviada. Em breve falamos no WhatsApp.");
    };

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const payload = {
        name: form.name.value.trim(),
        whatsapp: onlyDigits(form.whatsapp.value),
        cnpj: onlyDigits(form.cnpj.value),
        establishment: form.establishment.value.trim(),
        city: form.city.value.trim(),
        neighborhood: form.neighborhood.value.trim(),
        quantity: form.quantity.value,
        limitPrice: form.limitPrice.value,
        brands: form.brands.value.trim(),
        ref: form.ref.value.trim(),
      };

      if (payload.whatsapp.length < 10) {
        showToast("Informe um WhatsApp válido.");
        setFormStep(1);
        return;
      }
      if (!payload.quantity || Number(payload.quantity) <= 0) {
        showToast("Informe a quantidade desejada.");
        setFormStep(1);
        return;
      }
      if (payload.cnpj.length !== 14) {
        showToast("Informe um CNPJ com 14 dígitos.");
        return;
      }
      if (!payload.establishment || !payload.city || !payload.neighborhood) {
        showToast("Complete os dados do estabelecimento.");
        return;
      }

      const appsScriptUrl = data.googleForm?.appsScriptUrl;
      if (appsScriptUrl) {
        fetch(appsScriptUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
        }).catch(() => {});
        finish(payload);
        return;
      }

      const ids = data.googleForm?.entryIds || {};
      const action = data.googleForm?.actionUrl;

      if (action && ids.name) {
        const fd = new FormData();
        const map = {
          name: ids.name,
          whatsapp: ids.whatsapp,
          cnpj: ids.cnpj,
          establishment: ids.establishment,
          city: ids.city,
          neighborhood: ids.neighborhood,
          quantity: ids.quantity,
          limitPrice: ids.limitPrice,
          brands: ids.brands,
          ref: ids.ref,
        };
        Object.entries(map).forEach(([key, entry]) => {
          if (entry) fd.append(entry, payload[key] ?? "");
        });
        fetch(action, { method: "POST", mode: "no-cors", body: fd }).catch(
          () => {}
        );
        finish(payload);
        return;
      }

      const msg = [
        data.whatsapp.joinText,
        "",
        `Nome: ${payload.name}`,
        `WhatsApp: ${payload.whatsapp}`,
        `CNPJ: ${payload.cnpj}`,
        `Estabelecimento: ${payload.establishment}`,
        `Cidade: ${payload.city}`,
        `Bairro: ${payload.neighborhood}`,
        `Quantidade: ${payload.quantity} ${data.unitLabel}`,
        `Preço-limite: ${payload.limitPrice || "não informado"}`,
        `Marcas aceitas: ${payload.brands || "qualquer"}`,
        payload.ref ? `Convite: ${payload.ref}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      window.open(whatsappUrl(data.whatsapp.number, msg), "_blank");
      finish(payload);
    });
  }

  async function boot() {
    const res = await fetch("campaign.json", { cache: "no-store" });
    if (!res.ok) throw new Error("Não foi possível carregar campaign.json");
    const data = await res.json();
    const page = document.body.dataset.page;
    if (page === "landing") wireLanding(data);
    if (page === "form") wireForm(data);
  }

  boot().catch((err) => {
    console.error(err);
    showToast("Erro ao carregar a campanha. Verifique campaign.json.");
  });
})();
