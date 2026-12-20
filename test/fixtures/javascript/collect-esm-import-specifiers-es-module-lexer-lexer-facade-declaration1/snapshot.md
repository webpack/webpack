## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([18,19] )[19,20] {[21,22] }[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExportNamedDeclaration[0,23]
    declaration: FunctionDeclaration[7,23]
      id: Identifier[16,17] name="p"
      body: BlockStatement[21,23]
```

## prints {"mode":"beautify"}: code

```
export function p() {}
```

## prints {"mode":"minify"}: code

```
export function p(){}
```

## prints {"mode":"copy"}: code

```
export function p () {}
```
