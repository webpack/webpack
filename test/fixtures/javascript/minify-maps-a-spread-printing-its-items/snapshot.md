## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] var[18,21] name[22,23] =[24,25] [[26,27] name[27,30] ([30,31] )[31,32] ,[32,33] name[34,37] ([37,38] )[38,39] ][39,40] ;[40,41] name[43,47] ([47,48] ...[48,51] name[51,52] )[52,53] ;[53,54] var[56,59] name[60,61] =[62,63] {[64,65] name[66,67] :[67,68] name[69,74] ([74,75] )[75,76] }[77,78] ;[78,79] name[81,85] ([85,86] {[86,87] ...[88,91] name[91,92] ,[92,93] name[94,95] :[95,96] num[97,98] }[99,100] )[100,101] ;[101,102] }[103,104] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body: FunctionDeclaration[0,104]
    id: Identifier[9,12] name="run"
    body: BlockStatement[15,104]
      body[0]: VariableDeclaration[18,41] kind="var"
        declarations: VariableDeclarator[22,40]
          id: Identifier[22,23] name="a"
          init: ArrayExpression[26,40]
            elements[0]: CallExpression[27,32]
              callee: Identifier[27,30] name="one"
            elements[1]: CallExpression[34,39]
              callee: Identifier[34,37] name="two"
      body[1]: ExpressionStatement[43,54]
        expression: CallExpression[43,53]
          callee: Identifier[43,47] name="sink"
          arguments: SpreadElement[48,52]
            argument: Identifier[51,52] name="a"
      body[2]: VariableDeclaration[56,79] kind="var"
        declarations: VariableDeclarator[60,78]
          id: Identifier[60,61] name="o"
          init: ObjectExpression[64,78]
            properties: Property[66,76] kind="init"
              key: Identifier[66,67] name="x"
              value: CallExpression[69,76]
                callee: Identifier[69,74] name="three"
      body[3]: ExpressionStatement[81,102]
        expression: CallExpression[81,101]
          callee: Identifier[81,85] name="sink"
          arguments: ObjectExpression[86,100]
            properties[0]: SpreadElement[88,92]
              argument: Identifier[91,92] name="o"
            properties[1]: Property[94,98] kind="init"
              key: Identifier[94,95] name="y"
              value: Literal[97,98] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function run() {
  var a = [one(), two()];
  sink(...a);
  var o = { x: three() };
  sink({ ...o, y: 4 });
}
```

## prints {"mode":"minify"}: code

```
function run(){var a=[one(),two()];sink(...a);var o={x:three()};sink({...o,y:4})}
```

## prints {"mode":"copy"}: code

```
function run() {
	var a = [one(), two()];
	sink(...a);
	var o = { x: three() };
	sink({ ...o, y: 4 });
}

```

## prints {"mode":"minify","mangle":false}: code

```
function run(){sink(one(),two()),sink({x:three(),y:4})}
```
