## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,18] )[18,19] {[20,21] name[22,23] =[24,25] name[26,27] ([27,28] name[28,29] )[29,30] ;[30,31] if[32,34] ([35,36] name[36,40] )[40,41] {[42,43] for[44,47] ([48,49] const[49,54] name[55,56] name[57,59] name[60,64] )[64,65] name[66,67] ([67,68] name[68,69] )[69,70] }[71,72] return[73,79] name[80,81] }[82,83] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body: FunctionDeclaration[0,83]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,18] name="list"
    body: BlockStatement[20,83]
      body[0]: ExpressionStatement[22,31]
        expression: AssignmentExpression[22,30] operator="="
          left: Identifier[22,23] name="a"
          right: CallExpression[26,30]
            callee: Identifier[26,27] name="g"
            arguments: Identifier[28,29] name="a"
      body[1]: IfStatement[32,72]
        test: Identifier[36,40] name="list"
        consequent: BlockStatement[42,72]
          body: ForOfStatement[44,70]
            left: VariableDeclaration[49,56] kind="const"
              declarations: VariableDeclarator[55,56]
                id: Identifier[55,56] name="s"
            right: Identifier[60,64] name="list"
            body: ExpressionStatement[66,70]
              expression: CallExpression[66,70]
                callee: Identifier[66,67] name="h"
                arguments: Identifier[68,69] name="s"
      body[2]: ReturnStatement[73,81]
        argument: Identifier[80,81] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(a, list) {
  a = g(a);
  if (list) {
    for (const s of list) h(s);
  }
  return a;
}
```

## prints {"mode":"minify"}: code

```
function f(a,list){a=g(a);if(list){for(const s of list)h(s)}return a}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function f(s,t){s=g(s);if(t)for(let s of t)h(s);return s}
```

## prints {"mode":"minify","compress":{},"mangle":{},"safari10":true}: code

```
function f(s,t){s=g(s);if(t)for(let f of t)h(f);return s}
```

## prints {"mode":"copy"}: code

```
function f(a, list) { a = g(a); if (list) { for (const s of list) h(s) } return a }
```
