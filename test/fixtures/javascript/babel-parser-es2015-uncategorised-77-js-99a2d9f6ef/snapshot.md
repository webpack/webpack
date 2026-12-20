## tokenizes: tokens

```
export[0,6] function[7,15] name[16,21] ([21,22] )[22,23] {[24,25] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExportNamedDeclaration[0,27]
    declaration: FunctionDeclaration[7,27]
      id: Identifier[16,21] name="parse"
      body: BlockStatement[24,27]
```

## prints {"mode":"beautify"}: code

```
export function parse() {}
```

## prints {"mode":"minify"}: code

```
export function parse(){}
```

## prints {"mode":"copy"}: code

```
export function parse() { }
```
