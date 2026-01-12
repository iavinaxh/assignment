<script lang="ts">
  import { onMount } from 'svelte';

  let smtpConfigs: any[] = [];
  let loading = true;
  let error = '';

  onMount(async () => {
    try {
      const res = await fetch('/api/smtp', {
        credentials: 'include'
      });

      if (!res.ok) {
        throw new Error('Failed to load SMTP configs');
      }

      smtpConfigs = await res.json();
    } catch (e) {
      error = 'Unable to load SMTP configurations';
    } finally {
      loading = false;
    }
  });
</script>

<h2>SMTP Configurations</h2>

{#if loading}
  <p>Loading...</p>
{:else if error}
  <p style="color:red">{error}</p>
{:else if smtpConfigs.length === 0}
  <p>No SMTP configurations found.</p>
{:else}
  <ul>
    {#each smtpConfigs as config}
      <li>
        <strong>{config.host}</strong> — {config.email}
      </li>
    {/each}
  </ul>
{/if}
