## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] ([20,21] )[21,22] )[22,23] name[23,24] .[24,25] name[25,26] =[26,27] name[27,28] ([28,29] )[29,30] ;[30,31] else[31,35] name[36,37] .[37,38] name[38,39] =[39,40] name[40,41] ([41,42] )[42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="t"
    params[1]: Identifier[13,14] name="o"
    body: BlockStatement[15,44]
      body: IfStatement[16,43]
        test: CallExpression[19,22]
          callee: Identifier[19,20] name="t"
        consequent: ExpressionStatement[23,31]
          expression: AssignmentExpression[23,30] operator="="
            left: MemberExpression[23,26]
              object: Identifier[23,24] name="o"
              property: Identifier[25,26] name="a"
            right: CallExpression[27,30]
              callee: Identifier[27,28] name="x"
        alternate: ExpressionStatement[36,43]
          expression: AssignmentExpression[36,43] operator="="
            left: MemberExpression[36,39]
              object: Identifier[36,37] name="o"
              property: Identifier[38,39] name="a"
            right: CallExpression[40,43]
              callee: Identifier[40,41] name="y"
```

## prints {"mode":"beautify"}: code

```
function f(t, o) {
  if (t()) o.a = x(); else o.a = y();
}
```

## prints {"mode":"minify"}: code

```
function f(t,o){if(t())o.a=x();else o.a=y()}
```

## prints {"mode":"copy"}: code

```
function f(t,o){if(t())o.a=x();else o.a=y()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(t,o){o.a=t()?x():y()}
```
