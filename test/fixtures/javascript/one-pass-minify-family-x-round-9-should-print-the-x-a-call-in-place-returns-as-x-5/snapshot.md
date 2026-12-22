## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[27,28] return[28,34] !/~[35,36] !/~[36,37] ([37,38] name[38,39] .[39,40] name[40,41] ?[41,42] name[42,43] .[43,44] name[44,45] :[45,46] name[46,47] .[47,48] name[48,49] )[49,50] }[50,51] return[51,57] name[58,59] ([59,60] name[60,61] )[61,62] ?[62,63] num[63,64] :[64,65] num[65,66] }[66,67] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: FunctionDeclaration[0,67]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="t"
    body: BlockStatement[13,67]
      body[0]: FunctionDeclaration[14,51]
        id: Identifier[23,24] name="h"
        params: Identifier[25,26] name="t"
        body: BlockStatement[27,51]
          body: ReturnStatement[28,50]
            argument: UnaryExpression[35,50] prefix operator="!"
              argument: UnaryExpression[36,50] prefix operator="!"
                argument: ConditionalExpression[38,49]
                  test: MemberExpression[38,41]
                    object: Identifier[38,39] name="t"
                    property: Identifier[40,41] name="a"
                  consequent: MemberExpression[42,45]
                    object: Identifier[42,43] name="t"
                    property: Identifier[44,45] name="b"
                  alternate: MemberExpression[46,49]
                    object: Identifier[46,47] name="t"
                    property: Identifier[48,49] name="c"
      body[1]: ReturnStatement[51,66]
        argument: ConditionalExpression[58,66]
          test: CallExpression[58,62]
            callee: Identifier[58,59] name="h"
            arguments: Identifier[60,61] name="t"
          consequent: Literal[63,64] value=1 raw="1"
          alternate: Literal[65,66] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(t) {
  function h(t) {
    return !!(t.a ? t.b : t.c);
  }
  return h(t) ? 1 : 2;
}
```

## prints {"mode":"minify"}: code

```
function f(t){function h(t){return!!(t.a?t.b:t.c)}return h(t)?1:2}
```

## prints {"mode":"copy"}: code

```
function f(t){function h(t){return !!(t.a?t.b:t.c)}return h(t)?1:2}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(t){return(t.a?t.b:t.c)?1:2}
```
