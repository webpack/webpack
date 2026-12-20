## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] ?[3,4] true[4,8] :[8,9] true[9,13] ;[13,14] name[14,15] =[15,16] name[16,17] ([17,18] )[18,19] ?[19,20] false[20,25] :[25,26] false[26,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[2,13]
        test: Identifier[2,3] name="n"
        consequent: Literal[4,8] value=true raw="true"
        alternate: Literal[9,13] value=true raw="true"
  body[1]: ExpressionStatement[14,31]
    expression: AssignmentExpression[14,31] operator="="
      left: Identifier[14,15] name="y"
      right: ConditionalExpression[16,31]
        test: CallExpression[16,19]
          callee: Identifier[16,17] name="a"
        consequent: Literal[20,25] value=false raw="false"
        alternate: Literal[26,31] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
x = n ? true : true;
y = a() ? false : false;
```

## prints {"mode":"minify"}: code

```
x=n?true:true;y=a()?false:false;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=(n,!0),y=(a(),!1);
```

## prints {"mode":"copy"}: code

```
x=n?true:true;y=a()?false:false
```
