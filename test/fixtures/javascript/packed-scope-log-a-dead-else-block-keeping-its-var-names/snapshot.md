## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[21,22] if[24,26] ([27,28] name[28,29] )[29,30] {[31,32] name[35,36] ([36,37] )[37,38] ;[38,39] }[41,42] else[43,47] {[48,49] var[52,55] name[56,57] =[58,59] num[60,61] ,[61,62] name[63,64] =[65,66] {[67,68] name[69,70] :[70,71] num[72,73] }[74,75] ;[75,76] name[79,80] ([80,81] name[81,82] ,[82,83] name[84,85] )[85,86] ;[86,87] }[89,90] return[92,98] name[99,100] ;[100,101] }[102,103] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body: ExportNamedDeclaration[0,103]
    declaration: FunctionDeclaration[7,103]
      id: Identifier[16,17] name="f"
      params: Identifier[18,19] name="g"
      body: BlockStatement[21,103]
        body[0]: IfStatement[24,90]
          test: Identifier[28,29] name="g"
          consequent: BlockStatement[31,42]
            body: ExpressionStatement[35,39]
              expression: CallExpression[35,38]
                callee: Identifier[35,36] name="h"
          alternate: BlockStatement[48,90]
            body[0]: VariableDeclaration[52,76] kind="var"
              declarations[0]: VariableDeclarator[56,61]
                id: Identifier[56,57] name="i"
                init: Literal[60,61] value=1 raw="1"
              declarations[1]: VariableDeclarator[63,75]
                id: Identifier[63,64] name="a"
                init: ObjectExpression[67,75]
                  properties: Property[69,73] kind="init"
                    key: Identifier[69,70] name="b"
                    value: Literal[72,73] value=2 raw="2"
            body[1]: ExpressionStatement[79,87]
              expression: CallExpression[79,86]
                callee: Identifier[79,80] name="h"
                arguments[0]: Identifier[81,82] name="i"
                arguments[1]: Identifier[84,85] name="a"
        body[1]: ReturnStatement[92,101]
          argument: Identifier[99,100] name="i"
```

## prints {"mode":"beautify"}: code

```
export function f(g) {
  if (g) {
    h();
  } else {
    var i = 1, a = { b: 2 };
    h(i, a);
  }
  return i;
}
```

## prints {"mode":"minify"}: code

```
export function f(g){if(g){h()}else{var i=1,a={b:2};h(i,a)}return i}
```

## prints {"mode":"copy"}: code

```
export function f(g) {
	if (g) {
		h();
	} else {
		var i = 1, a = { b: 2 };
		h(i, a);
	}
	return i;
}

```
