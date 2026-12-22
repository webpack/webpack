## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] if[16,18] ([19,20] ([20,21] name[21,22] ([22,23] )[23,24] ,[24,25] num[26,27] )[27,28] )[28,29] return[30,36] num[37,38] ;[38,39] return[41,47] num[48,49] ;[49,50] }[51,52] name[53,54] ([54,55] name[55,56] ([56,57] )[57,58] )[58,59] ;[59,60] name[61,62] ([62,63] name[63,64] ([64,65] )[65,66] )[66,67] ;[67,68] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="h"
    body: BlockStatement[13,52]
      body[0]: IfStatement[16,39]
        test: SequenceExpression[21,27]
          expressions[0]: CallExpression[21,24]
            callee: Identifier[21,22] name="g"
          expressions[1]: Literal[26,27] value=1 raw="1"
        consequent: ReturnStatement[30,39]
          argument: Literal[37,38] value=1 raw="1"
      body[1]: ReturnStatement[41,50]
        argument: Literal[48,49] value=2 raw="2"
  body[1]: ExpressionStatement[53,60]
    expression: CallExpression[53,59]
      callee: Identifier[53,54] name="k"
      arguments: CallExpression[55,58]
        callee: Identifier[55,56] name="h"
  body[2]: ExpressionStatement[61,68]
    expression: CallExpression[61,67]
      callee: Identifier[61,62] name="k"
      arguments: CallExpression[63,66]
        callee: Identifier[63,64] name="h"
```

## prints {"mode":"beautify"}: code

```
function h() {
  if (g(), 1) return 1;
  return 2;
}
k(h());
k(h());
```

## prints {"mode":"minify"}: code

```
function h(){if(g(),1)return 1;return 2}k(h());k(h());
```

## prints {"mode":"copy"}: code

```
function h() {
	if ((g(), 1)) return 1;
	return 2;
}
k(h());
k(h());

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
function n(){return g(),1}k(n()),k(n());
```
