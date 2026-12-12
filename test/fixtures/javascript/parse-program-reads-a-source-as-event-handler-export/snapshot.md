## tokenizes: tokens

```
export[0,6] {[7,8] }[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExportNamedDeclaration[0,9]
```

## prints {"mode":"beautify"}: code

```
export {};
```

## prints {"mode":"minify"}: code

```
export{};
```

## parses {"options":{"sourceType":"event-handler"}}: tree

```
undefined
```

## parses {"options":{"sourceType":"event-handler"}}: errors

```
error[0,6]:import-outside-module
```

## prints {"mode":"copy"}: code

```
export {}
```
