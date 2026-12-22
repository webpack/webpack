## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] name[21,22] .[22,23] name[23,24] =[24,25] num[25,26] ;[26,27] name[27,28] ([28,29] )[29,30] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,31]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="t"
    params[1]: Identifier[13,14] name="o"
    body: BlockStatement[15,31]
      body[0]: IfStatement[16,27]
        test: Identifier[19,20] name="t"
        consequent: ExpressionStatement[21,27]
          expression: AssignmentExpression[21,26] operator="="
            left: MemberExpression[21,24]
              object: Identifier[21,22] name="o"
              property: Identifier[23,24] name="a"
            right: Literal[25,26] value=1 raw="1"
      body[1]: ExpressionStatement[27,30]
        expression: CallExpression[27,30]
          callee: Identifier[27,28] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(t, o) {
  if (t) o.a = 1;
  g();
}
```

## prints {"mode":"minify"}: code

```
function f(t,o){if(t)o.a=1;g()}
```

## prints {"mode":"copy"}: code

```
function f(t,o){if(t)o.a=1;g()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(t,o){if(t)o.a=1;g()}
```
