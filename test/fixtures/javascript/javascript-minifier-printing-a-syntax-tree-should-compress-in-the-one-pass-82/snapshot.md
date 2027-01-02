## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] function[21,29] name[30,31] ([31,32] name[32,33] )[33,34] {[34,35] return[35,41] name[42,43] ,[43,44] name[44,45] +/-[45,46] num[46,47] }[47,48] return[48,54] name[55,56] *[56,57] name[57,58] ([58,59] num[59,60] )[60,61] }[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: ExportNamedDeclaration[0,62]
    declaration: FunctionDeclaration[7,62]
      id: Identifier[16,17] name="h"
      params: Identifier[18,19] name="e"
      body: BlockStatement[20,62]
        body[0]: FunctionDeclaration[21,48]
          id: Identifier[30,31] name="M"
          params: Identifier[32,33] name="x"
          body: BlockStatement[34,48]
            body: ReturnStatement[35,47]
              argument: SequenceExpression[42,47]
                expressions[0]: Identifier[42,43] name="x"
                expressions[1]: BinaryExpression[44,47] operator="+"
                  left: Identifier[44,45] name="x"
                  right: Literal[46,47] value=1 raw="1"
        body[1]: ReturnStatement[48,61]
          argument: BinaryExpression[55,61] operator="*"
            left: Identifier[55,56] name="e"
            right: CallExpression[57,61]
              callee: Identifier[57,58] name="M"
              arguments: Literal[59,60] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
export function h(e) {
  function M(x) {
    return x, x + 1;
  }
  return e * M(0);
}
```

## prints {"mode":"minify"}: code

```
export function h(e){function M(x){return x,x+1}return e*M(0)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"module":true}: code

```
export function h(n){return n*1}
```

## prints {"mode":"copy"}: code

```
export function h(e){function M(x){return x,x+1}return e*M(0)}
```
