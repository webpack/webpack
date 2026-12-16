## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] comment[13,34|15,32|13,15]/* ([37,38] name[38,43] )[43,44] ;[44,45] const[47,52] name[53,57] =[58,59] comment[62,83|64,81|62,64]/* ([86,87] name[87,92] )[92,93] ;[93,94] const[96,101] name[102,106] =[107,108] comment[112,133|114,131|112,114]/* ([136,137] name[137,142] )[142,143] ;[143,144] const[147,152] name[153,157] =[158,159] comment[162,183|164,181|162,164]/* ([183,184] name[184,189] )[189,190] ;[190,191] const[193,198] name[199,203] =[204,205] comment[208,229|210,227|208,210]/* ([230,231] name[236,241] )[244,245] ;[245,246] end=247
```

## parses: tree

```
Program[0,247] sourceType="module"
  body[0]: VariableDeclaration[0,45] kind="const"
    declarations: VariableDeclarator[6,44]
      id: Identifier[6,10] name="foo1"
      init: Identifier[38,43] name="value"
  body[1]: VariableDeclaration[47,94] kind="const"
    declarations: VariableDeclarator[53,93]
      id: Identifier[53,57] name="foo2"
      init: Identifier[87,92] name="value"
  body[2]: VariableDeclaration[96,144] kind="const"
    declarations: VariableDeclarator[102,143]
      id: Identifier[102,106] name="foo3"
      init: Identifier[137,142] name="value"
  body[3]: VariableDeclaration[147,191] kind="const"
    declarations: VariableDeclarator[153,190]
      id: Identifier[153,157] name="foo4"
      init: Identifier[184,189] name="value"
  body[4]: VariableDeclaration[193,246] kind="const"
    declarations: VariableDeclarator[199,245]
      id: Identifier[199,203] name="foo5"
      init: Identifier[236,241] name="value"
```

## prints {"mode":"beautify"}: code

```
const foo1 = value;

const foo2 = value;

const foo3 = value;

const foo4 = value;

const foo5 = value;
```

## prints {"mode":"minify"}: code

```
const foo1=value;const foo2=value;const foo3=value;const foo4=value;const foo5=value;
```

## prints {"mode":"copy"}: code

```
const foo1 = /** @type {string} */
  (value);

const foo2 =
  /** @type {string} */
  (value);

const foo3 =

  /** @type {string} */
  (value);


const foo4 =
  /** @type {string} */(value);

const foo5 =
  /** @type {string} */ (
    value
  );

```
