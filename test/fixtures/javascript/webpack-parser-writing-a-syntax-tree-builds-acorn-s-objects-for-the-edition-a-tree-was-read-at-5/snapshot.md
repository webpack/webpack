## tokenizes: tokens

```
export[0,6] *[7,8] name[9,13] string[14,17|15,16]="a" ;[17,18] import[19,25] name[26,27] name[28,32] string[33,36|34,35]="c" ;[36,37] name[38,43] function[44,52] name[53,54] ([54,55] )[55,56] {[57,58] for[59,62] name[63,68] ([69,70] name[70,71] name[72,74] name[75,76] )[76,77] ;[77,78] }[79,80] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: ExportAllDeclaration[0,18]
    source: Literal[14,17] value="a" raw="\"a\""
  body[1]: ImportDeclaration[19,37]
    specifiers: ImportDefaultSpecifier[26,27]
      local: Identifier[26,27] name="b"
    source: Literal[33,36] value="c" raw="\"c\""
  body[2]: FunctionDeclaration[38,80] async
    id: Identifier[53,54] name="d"
    body: BlockStatement[57,80]
      body: ForOfStatement[59,78] await
        left: Identifier[70,71] name="e"
        right: Identifier[75,76] name="f"
        body: EmptyStatement[77,78]
```

## prints {"mode":"beautify"}: code

```
export * from "a";
import b from "c";
async function d() {
  for await (e of f) ;
}
```

## prints {"mode":"minify"}: code

```
export*from"a";import b from"c";async function d(){for await(e of f);}
```

## prints {"mode":"copy"}: code

```
export * from "a"; import b from "c"; async function d() { for await (e of f); }

```
