## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] .[15,16] name[16,17] =[17,18] name[18,19] .[19,20] name[20,21] +/-[21,22] num[22,23] }[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: FunctionDeclaration[0,24]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,24]
      body: ExpressionStatement[14,23]
        expression: AssignmentExpression[14,23] operator="="
          left: MemberExpression[14,17]
            object: Identifier[14,15] name="o"
            property: Identifier[16,17] name="p"
          right: BinaryExpression[18,23] operator="+"
            left: MemberExpression[18,21]
              object: Identifier[18,19] name="o"
              property: Identifier[20,21] name="p"
            right: Literal[22,23] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  o.p = o.p + 1;
}
```

## prints {"mode":"minify"}: code

```
function f(o){o.p=o.p+1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(o){o.p+=1}
```

## prints {"mode":"copy"}: code

```
function f(o){o.p=o.p+1}
```
