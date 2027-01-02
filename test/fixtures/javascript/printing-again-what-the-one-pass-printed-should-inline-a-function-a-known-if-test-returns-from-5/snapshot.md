## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] if[16,18] ([19,20] ([20,21] name[21,22] ([22,23] )[23,24] ,[24,25] name[26,27] ([27,28] )[28,29] ,[29,30] null[31,35] )[35,36] )[36,37] return[38,44] name[45,46] ([46,47] )[47,48] ;[48,49] return[51,57] ([58,59] name[59,60] ,[60,61] name[62,63] )[63,64] ;[64,65] }[66,67] name[68,69] ([69,70] name[70,71] ([71,72] )[72,73] )[73,74] ;[74,75] name[76,77] ([77,78] name[78,79] ([79,80] )[80,81] )[81,82] ;[82,83] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body[0]: FunctionDeclaration[0,67]
    id: Identifier[9,10] name="h"
    body: BlockStatement[13,67]
      body[0]: IfStatement[16,49]
        test: SequenceExpression[21,35]
          expressions[0]: CallExpression[21,24]
            callee: Identifier[21,22] name="g"
          expressions[1]: CallExpression[26,29]
            callee: Identifier[26,27] name="f"
          expressions[2]: Literal[31,35] raw="null"
        consequent: ReturnStatement[38,49]
          argument: CallExpression[45,48]
            callee: Identifier[45,46] name="x"
      body[1]: ReturnStatement[51,65]
        argument: SequenceExpression[59,63]
          expressions[0]: Identifier[59,60] name="a"
          expressions[1]: Identifier[62,63] name="b"
  body[1]: ExpressionStatement[68,75]
    expression: CallExpression[68,74]
      callee: Identifier[68,69] name="k"
      arguments: CallExpression[70,73]
        callee: Identifier[70,71] name="h"
  body[2]: ExpressionStatement[76,83]
    expression: CallExpression[76,82]
      callee: Identifier[76,77] name="k"
      arguments: CallExpression[78,81]
        callee: Identifier[78,79] name="h"
```

## prints {"mode":"beautify"}: code

```
function h() {
  if (g(), f(), null) return x();
  return a, b;
}
k(h());
k(h());
```

## prints {"mode":"minify"}: code

```
function h(){if(g(),f(),null)return x();return a,b}k(h());k(h());
```

## prints {"mode":"copy"}: code

```
function h() {
	if ((g(), f(), null)) return x();
	return (a, b);
}
k(h());
k(h());

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
function n(){return g(),f(),a,b}k(n()),k(n());
```
