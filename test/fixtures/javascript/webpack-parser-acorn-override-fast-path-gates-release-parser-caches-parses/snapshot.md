## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] num[14,17] ;[17,18] export[19,25] function[26,34] name[35,47] ([47,48] name[48,65] )[65,66] {[67,68] return[69,75] name[76,93] +/-[94,95] name[96,101] +/-[102,103] num[104,107] ;[107,108] }[109,110] end=110
```

## parses: tree

```
Program[0,110] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,11] name="value"
      init: Literal[14,17] value=123 raw="123"
  body[1]: ExportNamedDeclaration[19,110]
    declaration: FunctionDeclaration[26,110]
      id: Identifier[35,47] name="repeatedName"
      params: Identifier[48,65] name="repeatedParameter"
      body: BlockStatement[67,110]
        body: ReturnStatement[69,108]
          argument: BinaryExpression[76,107] operator="+"
            left: BinaryExpression[76,101] operator="+"
              left: Identifier[76,93] name="repeatedParameter"
              right: Identifier[96,101] name="value"
            right: Literal[104,107] value=0.5 raw="0.5"
```

## prints {"mode":"beautify"}: code

```
const value = 123;
export function repeatedName(repeatedParameter) {
  return repeatedParameter + value + .5;
}
```

## prints {"mode":"minify"}: code

```
const value=123;export function repeatedName(repeatedParameter){return repeatedParameter+value+.5}
```

## prints {"mode":"copy"}: code

```
const value = 123; export function repeatedName(repeatedParameter) { return repeatedParameter + value + 0.5; }
```
