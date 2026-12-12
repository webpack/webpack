## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] if[21,23] ([23,24] name[24,25] )[25,26] return[26,32] name[33,34] ;[34,35] else[35,39] return[40,46] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ExportNamedDeclaration[0,47]
    declaration: FunctionDeclaration[7,47]
      id: Identifier[16,17] name="s"
      params: Identifier[18,19] name="n"
      body: BlockStatement[20,47]
        body: IfStatement[21,46]
          test: Identifier[24,25] name="n"
          consequent: ReturnStatement[26,35]
            argument: Identifier[33,34] name="n"
          alternate: ReturnStatement[40,46]
```

## prints {"mode":"beautify"}: code

```
export function s(n) {
  if (n) return n; else return;
}
```

## prints {"mode":"minify"}: code

```
export function s(n){if(n)return n;else return}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function s(n){if(n)return n}
```

## prints {"mode":"copy"}: code

```
export function s(n){if(n)return n;else return}
```
