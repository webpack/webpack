## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,17] )[17,18] {[19,20] var[22,25] name[26,27] =[28,29] [[30,31] name[31,34] ([34,35] )[35,36] ,[36,37] name[38,41] ([41,42] )[42,43] ][43,44] ;[44,45] name[47,51] ([51,52] ...[52,55] name[55,56] )[56,57] ;[57,58] var[60,63] name[64,65] =[66,67] {[68,69] name[70,71] :[71,72] name[73,78] ([78,79] )[79,80] }[81,82] ;[82,83] name[85,89] ([89,90] {[90,91] ...[92,95] name[95,96] ,[96,97] name[98,99] :[99,100] num[101,102] }[103,104] )[104,105] ;[105,106] }[107,108] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body: FunctionDeclaration[0,108]
    id: Identifier[9,12] name="run"
    params: Identifier[13,17] name="sink"
    body: BlockStatement[19,108]
      body[0]: VariableDeclaration[22,45] kind="var"
        declarations: VariableDeclarator[26,44]
          id: Identifier[26,27] name="a"
          init: ArrayExpression[30,44]
            elements[0]: CallExpression[31,36]
              callee: Identifier[31,34] name="one"
            elements[1]: CallExpression[38,43]
              callee: Identifier[38,41] name="two"
      body[1]: ExpressionStatement[47,58]
        expression: CallExpression[47,57]
          callee: Identifier[47,51] name="sink"
          arguments: SpreadElement[52,56]
            argument: Identifier[55,56] name="a"
      body[2]: VariableDeclaration[60,83] kind="var"
        declarations: VariableDeclarator[64,82]
          id: Identifier[64,65] name="o"
          init: ObjectExpression[68,82]
            properties: Property[70,80] kind="init"
              key: Identifier[70,71] name="x"
              value: CallExpression[73,80]
                callee: Identifier[73,78] name="three"
      body[3]: ExpressionStatement[85,106]
        expression: CallExpression[85,105]
          callee: Identifier[85,89] name="sink"
          arguments: ObjectExpression[90,104]
            properties[0]: SpreadElement[92,96]
              argument: Identifier[95,96] name="o"
            properties[1]: Property[98,102] kind="init"
              key: Identifier[98,99] name="y"
              value: Literal[101,102] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function run(sink) {
  var a = [one(), two()];
  sink(...a);
  var o = { x: three() };
  sink({ ...o, y: 4 });
}
```

## prints {"mode":"minify"}: code

```
function run(sink){var a=[one(),two()];sink(...a);var o={x:three()};sink({...o,y:4})}
```

## prints {"mode":"copy"}: code

```
function run(sink) {
	var a = [one(), two()];
	sink(...a);
	var o = { x: three() };
	sink({ ...o, y: 4 });
}

```

## prints {"mode":"minify","mangle":false}: code

```
function run(sink){sink(one(),two()),sink({x:three(),y:4})}
```
