## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] try[13,16] {[16,17] return[17,23] name[24,25] ([25,26] )[26,27] }[27,28] catch[28,33] ([33,34] name[34,35] )[35,36] {[36,37] return[37,43] num[44,45] }[45,46] name[46,49] name[50,51] =[51,52] num[52,53] ;[53,54] function[54,62] name[63,64] ([64,65] )[65,66] {[66,67] return[67,73] name[74,75] +/-[75,76] name[76,77] }[77,78] }[78,79] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body: FunctionDeclaration[0,79]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,79]
      body[0]: TryStatement[13,46]
        block: BlockStatement[16,28]
          body: ReturnStatement[17,27]
            argument: CallExpression[24,27]
              callee: Identifier[24,25] name="g"
        handler: CatchClause[28,46]
          param: Identifier[34,35] name="e"
          body: BlockStatement[36,46]
            body: ReturnStatement[37,45]
              argument: Literal[44,45] value=0 raw="0"
      body[1]: VariableDeclaration[46,54] kind="let"
        declarations: VariableDeclarator[50,53]
          id: Identifier[50,51] name="x"
          init: Literal[52,53] value=1 raw="1"
      body[2]: FunctionDeclaration[54,78]
        id: Identifier[63,64] name="g"
        body: BlockStatement[66,78]
          body: ReturnStatement[67,77]
            argument: BinaryExpression[74,77] operator="+"
              left: Identifier[74,75] name="x"
              right: Identifier[76,77] name="x"
```

## prints {"mode":"beautify"}: code

```
function f() {
  try {
    return g();
  } catch (e) {
    return 0;
  }
  let x = 1;
  function g() {
    return x + x;
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){try{return g()}catch(e){return 0}let x=1;function g(){return x+x}}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){try{return x+x}catch(e){return 0}let x=1}
```

## prints {"mode":"copy"}: code

```
function f(){try{return g()}catch(e){return 0}let x=1;function g(){return x+x}}
```
