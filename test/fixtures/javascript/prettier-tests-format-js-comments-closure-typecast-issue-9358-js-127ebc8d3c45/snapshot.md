## tokenizes: tokens

```
const[0,5] name[6,14] =[15,16] comment[17,58|19,56|17,19]/* ([59,60] name[60,77] ||[78,80] name[81,84] )[84,85] ;[85,86] const[87,92] name[93,101] =[102,103] comment[104,145|106,143|104,106]/* ([146,147] name[147,164] +/-[165,166] name[167,170] )[170,171] ;[171,172] const[173,178] name[179,187] =[188,189] comment[190,231|192,229|190,192]/* ([232,233] name[233,250] ||[251,253] name[254,257] )[257,258] ?[259,260] name[261,264] :[265,266] name[267,270] ;[270,271] const[272,277] name[278,286] =[287,288] comment[289,330|291,328|289,291]/* ([333,334] name[334,351] ||[352,354] name[355,358] )[358,359] ?[360,361] name[362,365] :[366,367] name[368,371] ;[371,372] end=373
```

## parses: tree

```
Program[0,373] sourceType="module"
  body[0]: VariableDeclaration[0,86] kind="const"
    declarations: VariableDeclarator[6,85]
      id: Identifier[6,14] name="fooooba1"
      init: LogicalExpression[60,84] operator="||"
        left: Identifier[60,77] name="fooobaarbazzItems"
        right: Identifier[81,84] name="foo"
  body[1]: VariableDeclaration[87,172] kind="const"
    declarations: VariableDeclarator[93,171]
      id: Identifier[93,101] name="fooooba2"
      init: BinaryExpression[147,170] operator="+"
        left: Identifier[147,164] name="fooobaarbazzItems"
        right: Identifier[167,170] name="foo"
  body[2]: VariableDeclaration[173,271] kind="const"
    declarations: VariableDeclarator[179,270]
      id: Identifier[179,187] name="fooooba3"
      init: ConditionalExpression[232,270]
        test: LogicalExpression[233,257] operator="||"
          left: Identifier[233,250] name="fooobaarbazzItems"
          right: Identifier[254,257] name="foo"
        consequent: Identifier[261,264] name="foo"
        alternate: Identifier[267,270] name="bar"
  body[3]: VariableDeclaration[272,372] kind="const"
    declarations: VariableDeclarator[278,371]
      id: Identifier[278,286] name="fooooba4"
      init: ConditionalExpression[333,371]
        test: LogicalExpression[334,358] operator="||"
          left: Identifier[334,351] name="fooobaarbazzItems"
          right: Identifier[355,358] name="foo"
        consequent: Identifier[362,365] name="foo"
        alternate: Identifier[368,371] name="bar"
```

## prints {"mode":"beautify"}: code

```
const fooooba1 = fooobaarbazzItems || foo;
const fooooba2 = fooobaarbazzItems + foo;
const fooooba3 = fooobaarbazzItems || foo ? foo : bar;
const fooooba4 = fooobaarbazzItems || foo ? foo : bar;
```

## prints {"mode":"minify"}: code

```
const fooooba1=fooobaarbazzItems||foo;const fooooba2=fooobaarbazzItems+foo;const fooooba3=fooobaarbazzItems||foo?foo:bar;const fooooba4=fooobaarbazzItems||foo?foo:bar;
```

## prints {"mode":"copy"}: code

```
const fooooba1 = /** @type {Array.<fooo.barr.baaaaaaz>} */ (fooobaarbazzItems || foo);
const fooooba2 = /** @type {Array.<fooo.barr.baaaaaaz>} */ (fooobaarbazzItems + foo);
const fooooba3 = /** @type {Array.<fooo.barr.baaaaaaz>} */ (fooobaarbazzItems || foo) ? foo : bar;
const fooooba4 = /** @type {Array.<fooo.barr.baaaaaaz>} */
  (fooobaarbazzItems || foo) ? foo : bar;

```
