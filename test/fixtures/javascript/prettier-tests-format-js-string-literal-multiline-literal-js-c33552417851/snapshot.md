## tokenizes: tokens

```
comment[0,50|2,50|0,2]// const[52,57] name[58,78] =[79,80] string[81,128|82,127]="Multiline string         Multiline string" const[130,135] name[136,156] =[157,158] string[159,231|160,230]="Multiline string         Multiline string         Multiline string" end=232
```

## parses: tree

```
Program[0,232] sourceType="module"
  body[0]: VariableDeclaration[52,128] kind="const"
    declarations: VariableDeclarator[58,128]
      id: Identifier[58,78] name="loremIpsumFooBazBar1"
      init: Literal[81,128] value="Multiline string         Multiline string" raw="'Multiline string\\\n         Multiline string\\\n'"
  body[1]: VariableDeclaration[130,231] kind="const"
    declarations: VariableDeclarator[136,231]
      id: Identifier[136,156] name="loremIpsumFooBazBar2"
      init: Literal[159,231] value="Multiline string         Multiline string         Multiline string" raw="'Multiline string\\\n         Multiline string\\\n         Multiline string'"
```

## prints {"mode":"beautify"}: code

```
const loremIpsumFooBazBar1 = "Multiline string         Multiline string";

const loremIpsumFooBazBar2 =
  "Multiline string         Multiline string         Multiline string";
```

## prints {"mode":"minify"}: code

```
const loremIpsumFooBazBar1="Multiline string         Multiline string";const loremIpsumFooBazBar2="Multiline string         Multiline string         Multiline string";
```

## prints {"mode":"copy"}: code

```
// https://github.com/prettier/prettier/pull/13274

const loremIpsumFooBazBar1 = 'Multiline string\
         Multiline string\
'

const loremIpsumFooBazBar2 = 'Multiline string\
         Multiline string\
         Multiline string'

```
