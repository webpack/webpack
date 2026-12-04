## tokenizes: tokens

```
export[0,6] {[7,8] }[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExportNamedDeclaration[0,9]
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
export{};
```

## parses {"entry":"parseProgram","options":{"sourceType":"event-handler"}}: tree

```
undefined
```

## parses {"entry":"parseProgram","options":{"sourceType":"event-handler"}}: errors

```
error[0,6]:import-outside-module
```
