## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] name[5,14] ,[14,15] name[16,24] ,[24,25] name[26,27] .[27,28] default[28,35] ,[35,36] string[37,41|38,40]="\u000b" ][41,42] ;[42,43] if[44,46] ([47,48] name[48,49] )[49,50] do[51,53] name[54,55] ([55,56] )[56,57] ;[57,58] while[59,64] ([65,66] name[66,67] )[67,68] ;[68,69] else[70,74] name[75,76] ([76,77] )[77,78] ;[78,79] name[80,85] function[86,94] name[95,96] ([96,97] name[97,98] )[98,99] {[100,101] return[102,108] !/~[109,110] name[110,115] name[116,117] }[118,119] end=119
```

## parses: tree

```
Program[0,119] sourceType="module"
  body[0]: ExpressionStatement[0,43]
    expression: AssignmentExpression[0,42] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,42]
        elements[0]: Identifier[5,14] name="undefined"
        elements[1]: Identifier[16,24] name="Infinity"
        elements[2]: MemberExpression[26,35]
          object: Identifier[26,27] name="o"
          property: Identifier[28,35] name="default"
        elements[3]: Literal[37,41] value="\u000b" raw="'\\v'"
  body[1]: IfStatement[44,79]
    test: Identifier[48,49] name="a"
    consequent: DoWhileStatement[51,69]
      body: ExpressionStatement[54,58]
        expression: CallExpression[54,57]
          callee: Identifier[54,55] name="b"
      test: Identifier[66,67] name="c"
    alternate: ExpressionStatement[75,79]
      expression: CallExpression[75,78]
        callee: Identifier[75,76] name="d"
  body[2]: FunctionDeclaration[80,119] async
    id: Identifier[95,96] name="f"
    params: Identifier[97,98] name="x"
    body: BlockStatement[100,119]
      body: ReturnStatement[102,117]
        argument: UnaryExpression[109,117] prefix operator="!"
          argument: AwaitExpression[110,117]
            argument: Identifier[116,117] name="x"
```

## prints {"mode":"beautify"}: code

```
x = [undefined, Infinity, o.default, "\v"];
if (a) do {
  b();
} while (c); else d();
async function f(x) {
  return !await x;
}
```

## prints {"mode":"minify"}: code

```
x=[undefined,Infinity,o.default,"\v"];if(a)do{b()}while(c);else d();async function f(x){return!await x}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
x=[void 0,1/0,o.default,"\v"];if(a)do{b()}while(c);else d();async function f(n){return!await n}
```

## prints {"mode":"minify","compress":{},"mangle":{},"ie8":true}: code

```
x=[undefined,Infinity,o["default"],"\x0B"];if(a){do{b()}while(c)}else d();async function f(n){return!await n}
```

## prints {"mode":"minify","compress":{},"mangle":{},"safari10":true}: code

```
x=[void 0,1/0,o.default,"\v"];if(a)do{b()}while(c);else d();async function f(n){return!(await n)}
```

## prints {"mode":"copy"}: code

```
x = [undefined, Infinity, o.default, '\v']; if (a) do b(); while (c); else d(); async function f(x) { return !await x }
```
