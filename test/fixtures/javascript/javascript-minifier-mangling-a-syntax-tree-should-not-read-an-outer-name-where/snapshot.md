## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] name[16,19] name[20,21] =[22,23] name[24,25] ;[25,26] try[27,30] {[31,32] throw[33,38] num[39,40] }[41,42] catch[43,48] ([49,50] name[50,51] )[51,52] {[53,54] return[55,61] name[62,63] }[64,65] }[66,67] name[68,74] =[75,76] name[77,78] ([78,79] num[79,80] )[80,81] ;[81,82] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body[0]: FunctionDeclaration[0,67]
    id: Identifier[9,10] name="k"
    params: Identifier[11,12] name="e"
    body: BlockStatement[14,67]
      body[0]: VariableDeclaration[16,26] kind="let"
        declarations: VariableDeclarator[20,25]
          id: Identifier[20,21] name="a"
          init: Identifier[24,25] name="e"
      body[1]: TryStatement[27,65]
        block: BlockStatement[31,42]
          body: ThrowStatement[33,40]
            argument: Literal[39,40] value=2 raw="2"
        handler: CatchClause[43,65]
          param: Identifier[50,51] name="e"
          body: BlockStatement[53,65]
            body: ReturnStatement[55,63]
              argument: Identifier[62,63] name="a"
  body[1]: ExpressionStatement[68,82]
    expression: AssignmentExpression[68,81] operator="="
      left: Identifier[68,74] name="result"
      right: CallExpression[77,81]
        callee: Identifier[77,78] name="k"
        arguments: Literal[79,80] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function k(e) {
  let a = e;
  try {
    throw 2;
  } catch (e) {
    return a;
  }
}
result = k(1);
```

## prints {"mode":"minify"}: code

```
function k(e){let a=e;try{throw 2}catch(e){return a}}result=k(1);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function k(t){let e=t;try{throw 2}catch(t){return e}}result=k(1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function k(e){let a=e;try{throw 2}catch(e){return a}}result=k(1);
```

## prints {"mode":"copy"}: code

```
function k(e) { let a = e; try { throw 2 } catch (e) { return a } } result = k(1);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"catchAliases"}}: code

```
result=function(){try{throw 2}catch(t){return 1}}();
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"catchAliases"}}: check

```
throws: A held carrier changed: 28 first
```
