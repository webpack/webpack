## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] ([6,7] name[7,8] =[8,9] null[9,13] )[13,14] ==/!=/===/!==[14,16] null[16,20] ||[20,22] name[22,29] .[29,30] name[30,33] ([33,34] string[34,44|35,43]="fallback" )[44,45] ;[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[6,46]
    expression: LogicalExpression[6,45] operator="||"
      left: BinaryExpression[6,20] operator="!="
        left: AssignmentExpression[7,13] operator="="
          left: Identifier[7,8] name="a"
          right: Literal[9,13] raw="null"
        right: Literal[16,20] raw="null"
      right: CallExpression[22,45]
        callee: MemberExpression[22,33]
          object: Identifier[22,29] name="console"
          property: Identifier[30,33] name="log"
        arguments: Literal[34,44] value="fallback" raw="\"fallback\""
```

## prints {"mode":"beautify"}: code

```
var a;
(a = null) != null || console.log("fallback");
```

## prints {"mode":"minify"}: code

```
var a;(a=null)!=null||console.log("fallback");
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2019},"mangle":false,"ecma":2019}: code

```
var a;(a=null)!=null||console.log(`fallback`);
```

## prints {"mode":"copy"}: code

```
var a;(a=null)!=null||console.log("fallback");

```
