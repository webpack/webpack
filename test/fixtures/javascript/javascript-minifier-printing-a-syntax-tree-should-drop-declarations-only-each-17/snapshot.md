## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] class[12,17] name[18,19] {[19,20] }[20,21] name[22,23] =[24,25] name[26,27] ([27,28] )[28,29] ;[29,30] class[31,36] name[37,38] extends[39,46] name[47,48] {[48,49] }[49,50] name[51,52] ([52,53] )[53,54] }[54,55] )[55,56] ([56,57] )[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: ExpressionStatement[0,58]
    expression: CallExpression[0,58]
      callee: FunctionExpression[1,55]
        body: BlockStatement[11,55]
          body[0]: ClassDeclaration[12,21]
            id: Identifier[18,19] name="K"
            body: ClassBody[19,21]
          body[1]: ExpressionStatement[22,30]
            expression: AssignmentExpression[22,29] operator="="
              left: Identifier[22,23] name="K"
              right: CallExpression[26,29]
                callee: Identifier[26,27] name="h"
          body[2]: ClassDeclaration[31,50]
            id: Identifier[37,38] name="C"
            superClass: Identifier[47,48] name="K"
            body: ClassBody[48,50]
          body[3]: ExpressionStatement[51,54]
            expression: CallExpression[51,54]
              callee: Identifier[51,52] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    class K {}
    K = h();
    class C extends K {}
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){class K{}K=h();class C extends K{}g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
{class K{}K=h();class C extends K{}g()}
```

## prints {"mode":"copy"}: code

```
(function(){class K{} K = h(); class C extends K{} g()})()
```
