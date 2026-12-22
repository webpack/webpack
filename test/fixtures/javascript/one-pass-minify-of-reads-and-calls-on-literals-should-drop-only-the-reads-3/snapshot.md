## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ,[12,13] name[14,15] =[16,17] {[18,19] name[20,21] :[21,22] {[23,24] }[24,25] }[26,27] ;[27,28] function[29,37] name[38,39] ([39,40] )[40,41] {[42,43] name[44,47] .[47,48] name[48,52] ([52,53] string[53,56|54,55]="f" )[56,57] ;[57,58] return[59,65] name[66,67] ;[67,68] }[69,70] name[71,72] ([72,73] )[73,74] .[74,75] name[75,76] ;[76,77] name[78,79] ([79,80] )[80,81] .[81,82] name[82,83] .[83,84] name[84,85] ;[85,86] ([87,88] name[88,91] .[91,92] name[92,98] </>/<=/>=[99,100] num[101,102] ?[103,104] name[105,106] ([106,107] )[107,108] :[109,110] null[111,115] )[115,116] .[116,117] name[117,118] ;[118,119] name[120,127] .[127,128] name[128,131] ([131,132] name[132,135] .[135,136] name[136,140] ([140,141] )[141,142] )[142,143] ;[143,144] end=145
```

## parses: tree

```
Program[0,145] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="var"
    declarations[0]: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
    declarations[1]: VariableDeclarator[14,27]
      id: Identifier[14,15] name="o"
      init: ObjectExpression[18,27]
        properties: Property[20,25] kind="init"
          key: Identifier[20,21] name="p"
          value: ObjectExpression[23,25]
  body[1]: FunctionDeclaration[29,70]
    id: Identifier[38,39] name="f"
    body: BlockStatement[42,70]
      body[0]: ExpressionStatement[44,58]
        expression: CallExpression[44,57]
          callee: MemberExpression[44,52]
            object: Identifier[44,47] name="log"
            property: Identifier[48,52] name="push"
          arguments: Literal[53,56] value="f" raw="\"f\""
      body[1]: ReturnStatement[59,68]
        argument: Identifier[66,67] name="o"
  body[2]: ExpressionStatement[71,77]
    expression: MemberExpression[71,76]
      object: CallExpression[71,74]
        callee: Identifier[71,72] name="f"
      property: Identifier[75,76] name="p"
  body[3]: ExpressionStatement[78,86]
    expression: MemberExpression[78,85]
      object: MemberExpression[78,83]
        object: CallExpression[78,81]
          callee: Identifier[78,79] name="f"
        property: Identifier[82,83] name="p"
      property: Identifier[84,85] name="q"
  body[4]: ExpressionStatement[87,119]
    expression: MemberExpression[87,118]
      object: ConditionalExpression[88,115]
        test: BinaryExpression[88,102] operator=">"
          left: MemberExpression[88,98]
            object: Identifier[88,91] name="log"
            property: Identifier[92,98] name="length"
          right: Literal[101,102] value=1 raw="1"
        consequent: CallExpression[105,108]
          callee: Identifier[105,106] name="f"
        alternate: Literal[111,115] raw="null"
      property: Identifier[117,118] name="p"
  body[5]: ExpressionStatement[120,144]
    expression: CallExpression[120,143]
      callee: MemberExpression[120,131]
        object: Identifier[120,127] name="console"
        property: Identifier[128,131] name="log"
      arguments: CallExpression[132,142]
        callee: MemberExpression[132,140]
          object: Identifier[132,135] name="log"
          property: Identifier[136,140] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [], o = { p: {} };
function f() {
  log.push("f");
  return o;
}
f().p;
f().p.q;
(log.length > 1 ? f() : null).p;
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[],o={p:{}};function f(){log.push("f");return o}f().p;f().p.q;(log.length>1?f():null).p;console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [], o = { p: {} }; function f() { log.push("f"); return o; } f().p; f().p.q; (log.length > 1 ? f() : null).p; console.log(log.join());

```

## prints {"mode":"minify","compress":{"pure_getters":true},"mangle":false}: code

```
var log=[],o={p:{}};function f(){return log.push("f"),o}f(),f(),(log.length>1?f():null).p,console.log(log.join());
```
