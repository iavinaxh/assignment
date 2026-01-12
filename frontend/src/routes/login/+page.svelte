<script lang="ts">
  import { login } from '$lib/api/auth';
  import { goto } from '$app/navigation';

  let email = '';
  let password = '';
  let loading = false;
  let error = '';

  async function handleSubmit() {
    error = '';
    loading = true;

    try {
      await login(email, password);
      goto('/dashboard');
    } catch (e) {
      error = 'Invalid email or password';
    } finally {
      loading = false;
    }
  }
</script>

<h1>Login</h1>

<form on:submit|preventDefault={handleSubmit}>
  <input
    type="email"
    placeholder="Email"
    bind:value={email}
    required
  />

  <input
    type="password"
    placeholder="Password"
    bind:value={password}
    required
  />

  <button disabled={loading}>
    {loading ? 'Logging in...' : 'Login'}
  </button>

  {#if error}
    <p style="color: red">{error}</p>
  {/if}
</form>
