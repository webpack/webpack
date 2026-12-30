## tokenizes: tokens

```
const[0,5] name[6,27] =[28,29] string[30,46|31,45]="after-property" ;[46,47] const[48,53] name[54,72] =[73,74] string[75,88|76,87]="after-value" ;[88,89] const[90,95] name[96,104] =[105,106] [[107,108] name[108,129] ,[129,130] name[131,149] ][149,150] ;[150,151] const[152,157] name[158,164] =[165,166] [[167,168] name[168,186] ,[186,187] name[188,209] ][209,210] ;[210,211] name[212,219] .[219,220] name[220,223] ([223,224] name[224,232] .[232,233] name[233,237] ([237,238] )[238,239] ,[239,240] name[241,247] .[247,248] name[248,252] ([252,253] )[253,254] )[254,255] ;[255,256] end=257
```

## parses: tree

```
Program[0,257] sourceType="module"
  body[0]: VariableDeclaration[0,47] kind="const"
    declarations: VariableDeclarator[6,46]
      id: Identifier[6,27] name="PREFIX_AFTER_PROPERTY"
      init: Literal[30,46] value="after-property" raw="\"after-property\""
  body[1]: VariableDeclaration[48,89] kind="const"
    declarations: VariableDeclarator[54,88]
      id: Identifier[54,72] name="PREFIX_AFTER_VALUE"
      init: Literal[75,88] value="after-value" raw="\"after-value\""
  body[2]: VariableDeclaration[90,151] kind="const"
    declarations: VariableDeclarator[96,150]
      id: Identifier[96,104] name="PREFIXES"
      init: ArrayExpression[107,150]
        elements[0]: Identifier[108,129] name="PREFIX_AFTER_PROPERTY"
        elements[1]: Identifier[131,149] name="PREFIX_AFTER_VALUE"
  body[3]: VariableDeclaration[152,211] kind="const"
    declarations: VariableDeclarator[158,210]
      id: Identifier[158,164] name="OTHERS"
      init: ArrayExpression[167,210]
        elements[0]: Identifier[168,186] name="PREFIX_AFTER_VALUE"
        elements[1]: Identifier[188,209] name="PREFIX_AFTER_PROPERTY"
  body[4]: ExpressionStatement[212,256]
    expression: CallExpression[212,255]
      callee: MemberExpression[212,223]
        object: Identifier[212,219] name="console"
        property: Identifier[220,223] name="log"
      arguments[0]: CallExpression[224,239]
        callee: MemberExpression[224,237]
          object: Identifier[224,232] name="PREFIXES"
          property: Identifier[233,237] name="join"
      arguments[1]: CallExpression[241,254]
        callee: MemberExpression[241,252]
          object: Identifier[241,247] name="OTHERS"
          property: Identifier[248,252] name="join"
```

## prints {"mode":"beautify"}: code

```
const PREFIX_AFTER_PROPERTY = "after-property";
const PREFIX_AFTER_VALUE = "after-value";
const PREFIXES = [PREFIX_AFTER_PROPERTY, PREFIX_AFTER_VALUE];
const OTHERS = [PREFIX_AFTER_VALUE, PREFIX_AFTER_PROPERTY];
console.log(PREFIXES.join(), OTHERS.join());
```

## prints {"mode":"minify"}: code

```
const PREFIX_AFTER_PROPERTY="after-property";const PREFIX_AFTER_VALUE="after-value";const PREFIXES=[PREFIX_AFTER_PROPERTY,PREFIX_AFTER_VALUE];const OTHERS=[PREFIX_AFTER_VALUE,PREFIX_AFTER_PROPERTY];console.log(PREFIXES.join(),OTHERS.join());
```

## prints {"mode":"minify","sourceType":"commonjs","compress":{},"mangle":true}: code

```
const E="after-property",R="after-value",F=[E,R],P=[R,E];console.log(F.join(),P.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const PREFIX_AFTER_PROPERTY="after-property",PREFIX_AFTER_VALUE="after-value",PREFIXES=["after-property","after-value"],OTHERS=["after-value","after-property"];console.log(PREFIXES.join(),OTHERS.join());
```

## prints {"mode":"copy"}: code

```
const PREFIX_AFTER_PROPERTY = "after-property";
const PREFIX_AFTER_VALUE = "after-value";
const PREFIXES = [PREFIX_AFTER_PROPERTY, PREFIX_AFTER_VALUE];
const OTHERS = [PREFIX_AFTER_VALUE, PREFIX_AFTER_PROPERTY];
console.log(PREFIXES.join(), OTHERS.join());

```
