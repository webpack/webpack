## tokenizes: tokens

```
length 167172, sha256 da5bea43dd21bf7b
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] [[20,21] name[21,22] ][22,23] ;[23,24] name[24,25] ([25,26] )[26,27] ;[27,28] name[28,29] ([29,30] )[30,
…
] ([12017,12018] )[12018,12019] ;[12019,12020] name[12020,12021] ([12021,12022] )[12022,12023] ;[12023,12024] name[12024,12025] ([12025,12026] name[12026,12027] )[12027,12028] }[12028,12029] end=12029
```

## parses: tree

```
length 432969, sha256 f82605a8c570f3f2
Program[0,12029] sourceType="module"
  body: FunctionDeclaration[0,12029]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="p"
    body: BlockStatement[13,12029]
      body[0]: Var
…
   body[3001]: ExpressionStatement[12024,12028]
        expression: CallExpression[12024,12028]
          callee: Identifier[12024,12025] name="h"
          arguments: Identifier[12026,12027] name="o"
```

## prints {"mode":"beautify"}: code

```
length 21040, sha256 fa1f017353099db9
function f(p) {
  var o = [p];
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
 
…
;
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  g();
  h(o);
}
```

## prints {"mode":"minify"}: code

```
length 12029, sha256 bc3c1b35e407f4d9
function f(p){var o=[p];g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();
…
();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();h(o)}
```

## prints {"mode":"copy"}: code

```
length 12029, sha256 bc3c1b35e407f4d9
function f(p){var o=[p];g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();
…
();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();h(o)}
```

## prints {"mode":"minify","compress":false,"mangle":true}: code

```
length 12029, sha256 48d4d28c0e141239
function f(o){var f=[o];g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();
…
();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();g();h(f)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
length 12029, sha256 4f040d9c250cbf47
function f(p){var o=[p];g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),
…
(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),g(),h(o)}
```
