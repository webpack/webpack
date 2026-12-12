## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] name[16,19] name[20,21] =[22,23] name[24,25] ,[25,26] name[27,28] =[29,30] name[31,32] ;[32,33] try[34,37] {[38,39] throw[40,45] num[46,47] }[48,49] catch[50,55] ([56,57] name[57,58] )[58,59] {[60,61] return[62,68] name[69,70] +/-[71,72] name[73,74] }[75,76] }[77,78] name[79,85] =[86,87] name[88,89] ([89,90] num[90,91] )[91,92] ;[92,93] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: FunctionDeclaration[0,78]
    id: Identifier[9,10] name="k"
    params: Identifier[11,12] name="e"
    body: BlockStatement[14,78]
      body[0]: VariableDeclaration[16,33] kind="let"
        declarations[0]: VariableDeclarator[20,25]
          id: Identifier[20,21] name="a"
          init: Identifier[24,25] name="e"
        declarations[1]: VariableDeclarator[27,32]
          id: Identifier[27,28] name="b"
          init: Identifier[31,32] name="a"
      body[1]: TryStatement[34,76]
        block: BlockStatement[38,49]
          body: ThrowStatement[40,47]
            argument: Literal[46,47] value=2 raw="2"
        handler: CatchClause[50,76]
          param: Identifier[57,58] name="e"
          body: BlockStatement[60,76]
            body: ReturnStatement[62,74]
              argument: BinaryExpression[69,74] operator="+"
                left: Identifier[69,70] name="b"
                right: Identifier[73,74] name="e"
  body[1]: ExpressionStatement[79,93]
    expression: AssignmentExpression[79,92] operator="="
      left: Identifier[79,85] name="result"
      right: CallExpression[88,92]
        callee: Identifier[88,89] name="k"
        arguments: Literal[90,91] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function k(e) {
  let a = e, b = a;
  try {
    throw 2;
  } catch (e) {
    return b + e;
  }
}
result = k(1);
```

## prints {"mode":"minify"}: code

```
function k(e){let a=e,b=a;try{throw 2}catch(e){return b+e}}result=k(1);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function k(e){let t=e;try{throw 2}catch(e){return t+e}}result=k(1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function k(e){let b=e;try{throw 2}catch(e){return b+e}}result=k(1);
```

## prints {"mode":"copy"}: code

```
function k(e) { let a = e, b = a; try { throw 2 } catch (e) { return b + e } } result = k(1);
```
