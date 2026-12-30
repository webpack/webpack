## tokenizes: tokens

```
var[0,3] name[4,11] =[12,13] [[14,15] num[15,16] ,[16,17] num[18,19] ][19,20] ;[20,21] function[22,30] name[31,37] ([37,38] )[38,39] {[40,41] return[43,49] name[50,57] ;[57,58] }[59,60] name[61,68] .[68,69] name[69,72] ([72,73] name[73,80] )[80,81] ;[81,82] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="var"
    declarations: VariableDeclarator[4,20]
      id: Identifier[4,11] name="samples"
      init: ArrayExpression[14,20]
        elements[0]: Literal[15,16] value=2 raw="2"
        elements[1]: Literal[18,19] value=3 raw="3"
  body[1]: FunctionDeclaration[22,60]
    id: Identifier[31,37] name="unused"
    body: BlockStatement[40,60]
      body: ReturnStatement[43,58]
        argument: Identifier[50,57] name="samples"
  body[2]: ExpressionStatement[61,82]
    expression: CallExpression[61,81]
      callee: MemberExpression[61,72]
        object: Identifier[61,68] name="console"
        property: Identifier[69,72] name="log"
      arguments: Identifier[73,80] name="samples"
```

## prints {"mode":"beautify"}: code

```
var samples = [2, 3];
function unused() {
  return samples;
}
console.log(samples);
```

## prints {"mode":"minify"}: code

```
var samples=[2,3];function unused(){return samples}console.log(samples);
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
console.log([2,3]);
```

## prints {"mode":"copy"}: code

```
var samples = [2, 3];
function unused() {
	return samples;
}
console.log(samples);

```
