## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[21,22] return[23,29] name[30,31] ;[31,32] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExportNamedDeclaration[0,34]
    declaration: FunctionDeclaration[7,34]
      id: Identifier[16,17] name="f"
      params: Identifier[18,19] name="a"
      body: BlockStatement[21,34]
        body: ReturnStatement[23,32]
          argument: Identifier[30,31] name="b"
```

## prints {"mode":"beautify"}: code

```
export function f(a) {
  return b;
}
```

## prints {"mode":"minify"}: code

```
export function f(a){return b}
```

## prints {"mode":"copy"}: code

```
export function f(a) { return b; }

```
