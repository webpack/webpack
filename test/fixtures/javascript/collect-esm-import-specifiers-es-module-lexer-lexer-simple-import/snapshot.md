## tokenizes: tokens

```
import[7,13] name[14,18] name[19,23] string[24,30|25,29]="test" ;[30,31] name[38,45] .[45,46] name[46,49] ([49,50] name[50,54] )[54,55] ;[55,56] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: ImportDeclaration[7,31]
    specifiers: ImportDefaultSpecifier[14,18]
      local: Identifier[14,18] name="test"
    source: Literal[24,30] value="test" raw="\"test\""
  body[1]: ExpressionStatement[38,56]
    expression: CallExpression[38,55]
      callee: MemberExpression[38,49]
        object: Identifier[38,45] name="console"
        property: Identifier[46,49] name="log"
      arguments: Identifier[50,54] name="test"
```

## prints {"mode":"beautify"}: code

```
import test from "test";
console.log(test);
```

## prints {"mode":"minify"}: code

```
import test from"test";console.log(test);
```

## prints {"mode":"copy"}: code

```

      import test from "test";
      console.log(test);
    
```
