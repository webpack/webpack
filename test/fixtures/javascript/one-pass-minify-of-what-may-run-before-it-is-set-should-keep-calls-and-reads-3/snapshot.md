## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] try[13,16] {[16,17] name[17,18] ([18,19] )[19,20] }[20,21] catch[21,26] ([26,27] name[27,28] )[28,29] {[29,30] return[30,36] num[37,38] }[38,39] comment[39,63|41,61|39,41]/* var[63,66] name[67,68] =[68,69] ([69,70] )[70,71] =>[71,73] {[73,74] }[74,75] ;[75,76] function[76,84] name[85,86] ([86,87] )[87,88] {[88,89] name[89,90] ([90,91] )[91,92] }[92,93] }[93,94] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body: FunctionDeclaration[0,94]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,94]
      body[0]: TryStatement[13,39]
        block: BlockStatement[16,21]
          body: ExpressionStatement[17,20]
            expression: CallExpression[17,20]
              callee: Identifier[17,18] name="i"
        handler: CatchClause[21,39]
          param: Identifier[27,28] name="e"
          body: BlockStatement[29,39]
            body: ReturnStatement[30,38]
              argument: Literal[37,38] value=1 raw="1"
      body[1]: VariableDeclaration[63,76] kind="var"
        declarations: VariableDeclarator[67,75]
          id: Identifier[67,68] name="s"
          init: ArrowFunctionExpression[69,75]
            body: BlockStatement[73,75]
      body[2]: FunctionDeclaration[76,93]
        id: Identifier[85,86] name="i"
        body: BlockStatement[88,93]
          body: ExpressionStatement[89,92]
            expression: CallExpression[89,92]
              callee: Identifier[89,90] name="s"
```

## prints {"mode":"beautify"}: code

```
function f() {
  try {
    i();
  } catch (e) {
    return 1;
  }
  var s = () => {};
  function i() {
    s();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){try{i()}catch(e){return 1}var s=()=>{};function i(){s()}}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){try{s()}catch(e){return 1}var s=()=>{}}
```

## prints {"mode":"copy"}: code

```
function f(){try{i()}catch(e){return 1}/*#__NO_SIDE_EFFECTS__*/var s=()=>{};function i(){s()}}
```
