## tokenizes: tokens

```
import[0,6] name[7,12] *[13,14] name[15,17] name[18,19] name[20,24] string[25,28|26,27]="e" ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ImportDeclaration[0,29] phase="defer"
    specifiers: ImportNamespaceSpecifier[13,19]
      local: Identifier[18,19] name="d"
    source: Literal[25,28] value="e" raw="'e'"
```

## prints {"mode":"beautify"}: code

```
import defer * as d from "e";
```

## prints {"mode":"minify"}: code

```
import defer*as d from"e";
```

## prints {"mode":"copy"}: code

```
import defer * as d from 'e';
```

## parses {"options":{"importPhases":false}}: tree

```
undefined
```

## parses {"options":{"importPhases":false}}: errors

```
error[13,14]:unexpected-token
```
