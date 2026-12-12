## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] name[16,19] name[20,21] =[22,23] name[24,25] ;[25,26] try[27,30] {[31,32] throw[33,38] num[39,40] }[41,42] catch[43,48] ([49,50] name[50,51] )[51,52] {[53,54] return[55,61] name[62,63] +/-[64,65] name[66,67] }[68,69] }[70,71] name[72,78] =[79,80] name[81,82] ([82,83] num[83,84] )[84,85] ;[85,86] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: FunctionDeclaration[0,71]
    id: Identifier[9,10] name="k"
    params: Identifier[11,12] name="e"
    body: BlockStatement[14,71]
      body[0]: VariableDeclaration[16,26] kind="let"
        declarations: VariableDeclarator[20,25]
          id: Identifier[20,21] name="a"
          init: Identifier[24,25] name="e"
      body[1]: TryStatement[27,69]
        block: BlockStatement[31,42]
          body: ThrowStatement[33,40]
            argument: Literal[39,40] value=2 raw="2"
        handler: CatchClause[43,69]
          param: Identifier[50,51] name="e"
          body: BlockStatement[53,69]
            body: ReturnStatement[55,67]
              argument: BinaryExpression[62,67] operator="+"
                left: Identifier[62,63] name="a"
                right: Identifier[66,67] name="e"
  body[1]: ExpressionStatement[72,86]
    expression: AssignmentExpression[72,85] operator="="
      left: Identifier[72,78] name="result"
      right: CallExpression[81,85]
        callee: Identifier[81,82] name="k"
        arguments: Literal[83,84] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function k(e) {
  let a = e;
  try {
    throw 2;
  } catch (e) {
    return a + e;
  }
}
result = k(1);
```

## prints {"mode":"minify"}: code

```
function k(e){let a=e;try{throw 2}catch(e){return a+e}}result=k(1);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function k(e){let t=e;try{throw 2}catch(e){return t+e}}result=k(1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function k(e){let a=e;try{throw 2}catch(e){return a+e}}result=k(1);
```

## prints {"mode":"copy"}: code

```
function k(e) { let a = e; try { throw 2 } catch (e) { return a + e } } result = k(1);
```
