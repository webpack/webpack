## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] true[19,23] )[23,24] name[24,25] .[25,26] name[26,27] =[27,28] num[28,29] ;[29,30] else[30,34] name[35,36] .[36,37] name[37,38] =[38,39] num[39,40] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="t"
    params[1]: Identifier[13,14] name="o"
    body: BlockStatement[15,41]
      body: IfStatement[16,40]
        test: Literal[19,23] value=true raw="true"
        consequent: ExpressionStatement[24,30]
          expression: AssignmentExpression[24,29] operator="="
            left: MemberExpression[24,27]
              object: Identifier[24,25] name="o"
              property: Identifier[26,27] name="a"
            right: Literal[28,29] value=1 raw="1"
        alternate: ExpressionStatement[35,40]
          expression: AssignmentExpression[35,40] operator="="
            left: MemberExpression[35,38]
              object: Identifier[35,36] name="o"
              property: Identifier[37,38] name="a"
            right: Literal[39,40] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(t, o) {
  if (true) o.a = 1; else o.a = 2;
}
```

## prints {"mode":"minify"}: code

```
function f(t,o){if(true)o.a=1;else o.a=2}
```

## prints {"mode":"copy"}: code

```
function f(t,o){if(true)o.a=1;else o.a=2}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(t,o){o.a=1}
```
