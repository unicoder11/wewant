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

  function showToast(message) {
    let el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("is-on");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("is-on"), 3200);
  }

  function renderCountdown(root, closesAt) {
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
    const maxH = 120;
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
          <div class="tier-price">${fmtMoney(t.unitPriceCents).replace(
            "R$",
            "R$"
          )}</div>
          <div class="tier-bar" style="height:${h}px"></div>
          <div class="tier-vol">${label}</div>
        </div>`;
      })
      .join("");
  }

  function updateEconomics(data, volume) {
    const tier = priceAtVolume(data.tiers, volume);
    const next = nextTier(data.tiers, volume);
    const savingsPct =
      ((data.referencePriceCents - tier.unitPriceCents) /
        data.referencePriceCents) *
      100;
    const collective =
      ((data.referencePriceCents - tier.unitPriceCents) * volume) / 100;

    const priceNow = document.querySelector("[data-price-now]");
    const volumeBig = document.querySelector("[data-volume-big]");
    const nextEl = document.querySelector("[data-next-tier]");
    const pctEl = document.querySelector("[data-savings-pct]");
    const colEl = document.querySelector("[data-savings-collective]");
    const fill = document.querySelector("[data-progress-fill]");
    const pctGoal = document.querySelector("[data-progress-pct]");
    const goalMeta = document.querySelector("[data-goal]");
    const demand = document.querySelector("[data-demand]");
    const establishments = document.querySelector("[data-establishments]");

    if (priceNow) {
      priceNow.innerHTML = `${fmtMoney(tier.unitPriceCents)}<small>Preço coletivo por ${data.unit === "L" ? "litro" : "unidade"}</small>`;
    }
    if (volumeBig) volumeBig.textContent = fmtLiters(volume, data.unitLabel);
    if (nextEl) {
      nextEl.textContent = next
        ? `Faltam ${fmtNumber(next.minVolume - volume)} ${data.unitLabel} para o próximo desconto!`
        : "Melhor faixa da tabela atingida.";
    }
    if (pctEl) pctEl.textContent = `${savingsPct.toFixed(1).replace(".", ",")}%`;
    if (colEl) colEl.textContent = fmtMoney(Math.round(collective * 100));
    if (fill && data.goal) {
      const p = Math.min(100, (volume / data.goal) * 100);
      fill.style.width = `${p}%`;
      if (pctGoal) pctGoal.textContent = `${p.toFixed(2).replace(".", ",")}%`;
    }
    if (goalMeta) {
      goalMeta.textContent = `Meta inicial: ${fmtNumber(data.goal)} ${data.unitLabel}`;
    }
    if (demand) demand.textContent = fmtLiters(volume, data.unitLabel).replace(
      ` ${data.unitLabel}`,
      ` ${data.unit}`
    );
    if (establishments) {
      establishments.textContent = fmtNumber(data.establishments);
    }

    renderTiers(document.querySelector("[data-tiers]"), data.tiers, volume);
  }

  function wireLanding(data) {
    document.title = `${data.brand} — ${data.title}`;
    const brand = document.querySelector("[data-brand]");
    const banner = document.querySelector("[data-banner]");
    const title = document.querySelector("[data-title]");
    const subtitle = document.querySelector("[data-subtitle]");
    const tagline = document.querySelector("[data-tagline]");
    const img = document.querySelector("[data-product-image]");
    const refPrice = document.querySelector("[data-price-ref]");
    const cta = document.querySelectorAll("[data-cta]");
    const disclaimer = document.querySelector("[data-disclaimer]");
    const countdownLabel = document.querySelector("[data-countdown-label]");

    if (brand) brand.innerHTML = `${data.brand.replace(/want$/i, '<span>want</span>')}`;
    if (banner) banner.textContent = data.banner;
    if (title) title.textContent = data.title;
    if (subtitle) subtitle.textContent = data.subtitle;
    if (tagline) tagline.textContent = data.tagline;
    if (img) {
      img.src = data.productImage;
      img.alt = data.title;
    }
    if (refPrice) {
      refPrice.textContent = `${fmtMoney(data.referencePriceCents)} / ${data.unit === "L" ? "litro" : "un"}`;
    }
    cta.forEach((el) => {
      if (el.tagName === "A" || el.tagName === "BUTTON") {
        if (el.dataset.role === "join") el.textContent = data.cta.toUpperCase();
      }
    });
    if (disclaimer) {
      disclaimer.textContent = data.disclaimer || "";
      disclaimer.hidden = !data.disclaimer;
    }
    if (countdownLabel) countdownLabel.textContent = data.countdownLabel;

    let volume = data.volume;
    updateEconomics(data, volume);
    renderCountdown(document.querySelector("[data-countdown]"), data.closesAt);

    const slider = document.querySelector("[data-sim-slider]");
    if (slider) {
      const max = Math.max(data.goal * 6, data.tiers.at(-1).minVolume);
      slider.min = String(data.tiers[0].minVolume);
      slider.max = String(max);
      slider.value = String(volume);
      slider.addEventListener("input", () => {
        volume = Number(slider.value);
        updateEconomics(data, volume);
      });
    }

    const joinLinks = document.querySelectorAll("[data-join-href]");
    joinLinks.forEach((a) => {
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

  function wireForm(data) {
    document.title = `Participar — ${data.title}`;
    const title = document.querySelector("[data-title]");
    const lead = document.querySelector("[data-lead]");
    if (title) title.textContent = data.cta;
    if (lead) {
      lead.textContent = `Campanha: ${data.title}. Informe quanto pretende comprar e até que preço.`;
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

    const embed = data.googleForm?.embedUrl;
    const embedWrap = document.querySelector("[data-embed]");
    if (embed && embedWrap) {
      embedWrap.classList.add("is-on");
      const iframe = embedWrap.querySelector("iframe");
      if (iframe) iframe.src = embed;
      if (form) form.hidden = true;
    }

    const waFallback = document.querySelector("[data-wa-fallback]");
    if (waFallback) {
      waFallback.href = whatsappUrl(data.whatsapp.number, data.whatsapp.joinText);
    }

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

      if (payload.cnpj.length !== 14) {
        showToast("Informe um CNPJ com 14 dígitos.");
        return;
      }
      if (payload.whatsapp.length < 10) {
        showToast("Informe um WhatsApp válido.");
        return;
      }
      if (!payload.quantity || Number(payload.quantity) <= 0) {
        showToast("Informe a quantidade desejada.");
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
        showToast("Intenção enviada. Já está na planilha.");
        form.reset();
        if (refInput) refInput.value = ref;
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
        showToast("Intenção enviada. Já está na planilha.");
        form.reset();
        if (refInput) refInput.value = ref;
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
      showToast("Abrindo WhatsApp com seus dados. Configure o Google Form no campaign.json para gravar na planilha.");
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
