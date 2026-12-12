## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,19|15,18]="./a" ;[19,20] import[22,28] name[29,30] name[31,35] string[36,41|37,40]="./b" ;[41,42] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: ImportDeclaration[0,20]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,19] value="./a" raw="\"./a\""
  body[1]: ImportDeclaration[22,42]
    specifiers: ImportDefaultSpecifier[29,30]
      local: Identifier[29,30] name="b"
    source: Literal[36,41] value="./b" raw="\"./b\""
```

## prints {"mode":"beautify"}: code

```
import a from "./a";
import b from "./b";
```

## prints {"mode":"minify"}: code

```
import a from"./a";import b from"./b";
```

## prints {"mode":"copy"}: code

```
"import a from \"./a\";\r\nimport b from \"./b\";\r\n"
```
