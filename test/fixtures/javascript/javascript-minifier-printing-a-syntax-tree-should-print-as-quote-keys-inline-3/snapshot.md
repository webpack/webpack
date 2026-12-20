## tokenizes: tokens

```
import[0,6] name[7,12] *[13,14] name[15,17] name[18,20] name[21,25] string[26,34|27,33]="./x.js" ;[34,35] name[36,43] .[43,44] name[44,47] ([47,48] name[48,50] )[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body[0]: ImportDeclaration[0,35] phase="defer"
    specifiers: ImportNamespaceSpecifier[13,20]
      local: Identifier[18,20] name="ns"
    source: Literal[26,34] value="./x.js" raw="'./x.js'"
  body[1]: ExpressionStatement[36,51]
    expression: CallExpression[36,51]
      callee: MemberExpression[36,47]
        object: Identifier[36,43] name="console"
        property: Identifier[44,47] name="log"
      arguments: Identifier[48,50] name="ns"
```

## prints {"mode":"beautify"}: code

```
import defer * as ns from "./x.js";
console.log(ns);
```

## prints {"mode":"minify"}: code

```
import defer*as ns from"./x.js";console.log(ns);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
import defer*as o from"./x.js";console.log(o);
```

## prints {"mode":"copy"}: code

```
import defer * as ns from './x.js'; console.log(ns)
```
