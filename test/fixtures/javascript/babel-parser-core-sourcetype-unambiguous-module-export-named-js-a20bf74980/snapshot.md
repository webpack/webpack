## tokenizes: tokens

```
export[0,6] function[7,15] name[16,18] ([18,19] )[19,20] {[20,21] }[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExportNamedDeclaration[0,22]
    declaration: FunctionDeclaration[7,22]
      id: Identifier[16,18] name="fn"
      body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
export function fn() {}
```

## prints {"mode":"minify"}: code

```
export function fn(){}
```

## prints {"mode":"copy"}: code

```
export function fn(){}

```
