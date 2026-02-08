function LoginForm() {
    return (
      <section>
        <h2>Login</h2>
        <form action="">
          <input type="text" placeholder="увійди в акаунт (login)" />
          <input type="text" placeholder="pasword" />
          <button type="submit">увійти</button>
        </form>
      </section>
    );
}

export {LoginForm}