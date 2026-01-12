<script lang="ts">
  export let data;
</script>

<nav style="padding: 12px; border-bottom: 1px solid #ccc;">
  <strong>Bulk Email Sender</strong>

  <span style="margin-left: 20px;">
    <a href="/dashboard">Dashboard</a>
  </span>

  <span style="margin-left: 10px;">
    <a href="/dashboard/smtp">SMTP Configs</a>
  </span>

  <span style="float: right;">
    {#if data?.user}
      {data.user.email}
    {/if}
  </span>
</nav>

<main style="padding: 16px;">
  <slot />
</main>
