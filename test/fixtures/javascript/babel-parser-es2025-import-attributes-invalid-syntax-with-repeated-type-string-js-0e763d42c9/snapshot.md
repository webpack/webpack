## tokenizes: tokens

```
import[0,6] name[7,10] name[11,15] string[16,26|17,25]="foo.json" with[27,31] {[32,33] string[34,40|35,39]="type" :[40,41] string[42,48|43,47]="json" ,[48,49] name[50,54] :[54,55] string[56,62|57,61]="html" ,[62,63] string[64,70|65,69]="type" :[70,71] string[72,76|73,75]="js" }[77,78] ;[78,79] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body: ImportDeclaration[0,79]
    specifiers: ImportDefaultSpecifier[7,10]
      local: Identifier[7,10] name="foo"
    source: Literal[16,26] value="foo.json" raw="\"foo.json\""
    attributes[0]: ImportAttribute[34,48]
      key: Literal[34,40] value="type" raw="\"type\""
      value: Literal[42,48] value="json" raw="\"json\""
    attributes[1]: ImportAttribute[50,62]
      key: Identifier[50,54] name="type"
      value: Literal[56,62] value="html" raw="\"html\""
    attributes[2]: ImportAttribute[64,76]
      key: Literal[64,70] value="type" raw="\"type\""
      value: Literal[72,76] value="js" raw="\"js\""
```

## parses: errors

```
warning[50,54]:module-attributes-with-duplicate-keys warning[64,70]:module-attributes-with-duplicate-keys
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate attribute key 'type' (1:50)
```
