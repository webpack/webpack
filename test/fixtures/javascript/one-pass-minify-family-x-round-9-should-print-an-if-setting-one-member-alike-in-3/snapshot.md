## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] name[21,22] .[22,23] name[23,24] =[24,25] name[25,26] +/-[26,27] name[27,28] +/-[28,29] name[29,30] ;[30,31] else[31,35] name[36,37] .[37,38] name[38,39] =[39,40] num[40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="t"
    params[1]: Identifier[13,14] name="o"
    body: BlockStatement[15,42]
      body: IfStatement[16,41]
        test: Identifier[19,20] name="t"
        consequent: ExpressionStatement[21,31]
          expression: AssignmentExpression[21,30] operator="="
            left: MemberExpression[21,24]
              object: Identifier[21,22] name="o"
              property: Identifier[23,24] name="a"
            right: BinaryExpression[25,30] operator="+"
              left: BinaryExpression[25,28] operator="+"
                left: Identifier[25,26] name="x"
                right: Identifier[27,28] name="y"
              right: Identifier[29,30] name="z"
        alternate: ExpressionStatement[36,41]
          expression: AssignmentExpression[36,41] operator="="
            left: MemberExpression[36,39]
              object: Identifier[36,37] name="o"
              property: Identifier[38,39] name="a"
            right: Literal[40,41] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(t, o) {
  if (t) o.a = x + y + z; else o.a = 1;
}
```

## prints {"mode":"minify"}: code

```
function f(t,o){if(t)o.a=x+y+z;else o.a=1}
```

## prints {"mode":"copy"}: code

```
function f(t,o){if(t)o.a=x+y+z;else o.a=1}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(t,o){o.a=t?x+y+z:1}
```
