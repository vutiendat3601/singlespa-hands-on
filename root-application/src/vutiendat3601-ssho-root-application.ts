import { Application, registerApplication, start } from "single-spa";

const apps = [
  {
    name: "@vutiendat3601/ssho-layout",
    module: "@vutiendat3601/ssho-layout",
    activeWhen: ["/"],
  },
  {
    name: "@vutiendat3601/ssho-dashboard",
    module: "@vutiendat3601/ssho-dashboard",
    activeWhen: ["/"],
  },
];

apps.forEach(({ name, module, activeWhen }) => {
  registerApplication({
    name,
    app: () =>
      import(
        /* webpackIgnore: true */ // @ts-ignore-next
        module
      ),
    activeWhen,
  });
});

start({
  urlRerouteOnly: true,
});
