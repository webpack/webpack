## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] name[16,19] name[20,21] =[22,23] name[24,25] ;[25,26] name[27,28] ([28,29] name[29,30] )[30,31] ;[31,32] try[33,36] {[37,38] throw[39,44] num[45,46] }[47,48] catch[49,54] ([55,56] name[56,57] )[57,58] {[59,60] return[61,67] name[68,69] }[70,71] }[72,73] function[74,82] name[83,84] ([84,85] )[85,86] {[87,88] }[88,89] name[90,96] =[97,98] name[99,100] ([100,101] num[101,102] )[102,103] ;[103,104] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body[0]: FunctionDeclaration[0,73]
    id: Identifier[9,10] name="k"
    params: Identifier[11,12] name="e"
    body: BlockStatement[14,73]
      body[0]: VariableDeclaration[16,26] kind="let"
        declarations: VariableDeclarator[20,25]
          id: Identifier[20,21] name="a"
          init: Identifier[24,25] name="e"
      body[1]: ExpressionStatement[27,32]
        expression: CallExpression[27,31]
          callee: Identifier[27,28] name="g"
          arguments: Identifier[29,30] name="a"
      body[2]: TryStatement[33,71]
        block: BlockStatement[37,48]
          body: ThrowStatement[39,46]
            argument: Literal[45,46] value=2 raw="2"
        handler: CatchClause[49,71]
          param: Identifier[56,57] name="e"
          body: BlockStatement[59,71]
            body: ReturnStatement[61,69]
              argument: Identifier[68,69] name="a"
  body[1]: FunctionDeclaration[74,89]
    id: Identifier[83,84] name="g"
    body: BlockStatement[87,89]
  body[2]: ExpressionStatement[90,104]
    expression: AssignmentExpression[90,103] operator="="
      left: Identifier[90,96] name="result"
      right: CallExpression[99,103]
        callee: Identifier[99,100] name="k"
        arguments: Literal[101,102] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function k(e) {
  let a = e;
  g(a);
  try {
    throw 2;
  } catch (e) {
    return a;
  }
}
function g() {}
result = k(1);
```

## prints {"mode":"minify"}: code

```
function k(e){let a=e;g(a);try{throw 2}catch(e){return a}}function g(){}result=k(1);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function k(t){let e=t;g(e);try{throw 2}catch(t){return e}}function g(){}result=k(1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function k(e){let a=e;g(a);try{throw 2}catch(e){return a}}function g(){}result=k(1);
```

## prints {"mode":"copy"}: code

```
function k(e) { let a = e; g(a); try { throw 2 } catch (e) { return a } } function g() {} result = k(1);
```
