## tokenizes: tokens

```
class[1,6] name[7,10] {[11,12] name[15,16] ([16,17] name[17,20] comment[21,31|23,29|21,23]/* )[31,32] {[33,34] }[34,35] name[39,40] ([40,41] name[41,44] comment[45,55|47,53|45,47]/* )[58,59] {[60,61] }[61,62] name[66,67] ([67,68] name[73,76] comment[77,87|79,85|77,79]/* ,[87,88] name[93,97] comment[98,108|100,106|98,100]/* ,[108,109] name[114,118] comment[119,129|121,127|119,121]/* ,[129,130] name[135,139] comment[140,150|142,148|140,142]/* )[153,154] {[155,156] }[156,157] name[161,162] ([162,163] name[168,171] comment[172,182|174,180|172,174]/* ,[182,183] name[188,192] comment[193,203|195,201|193,195]/* ,[203,204] name[209,213] comment[214,224|216,222|214,216]/* ,[224,225] name[230,234] comment[235,245|237,243|235,237]/* )[248,249] comment[250,260|252,258|250,252]/* {[261,262] }[262,263] comment[267,285|269,285|267,269]// name[288,289] ([289,290] name[290,293] comment[294,304|296,302|294,296]/* )[307,308] {[309,310] }[310,311] comment[315,333|317,333|315,317]// name[336,337] ([337,338] name[343,346] comment[347,357|349,355|347,349]/* ,[357,358] name[363,367] comment[368,378|370,376|368,370]/* ,[378,379] name[384,388] comment[389,399|391,397|389,391]/* ,[399,400] name[405,409] comment[410,420|412,418|410,412]/* )[423,424] {[425,426] }[426,427] comment[431,449|433,449|431,433]// name[452,453] ([453,454] name[459,462] comment[463,473|465,471|463,465]/* ,[473,474] name[479,483] comment[484,494|486,492|484,486]/* ,[494,495] name[500,504] comment[505,515|507,513|505,507]/* ,[515,516] name[521,525] comment[526,536|528,534|526,528]/* )[539,540] {[541,542] }[542,543] comment[544,555|546,553|544,546]/* }[556,557] end=558
```

## parses: tree

```
Program[0,558] sourceType="module"
  body: ClassDeclaration[1,557]
    id: Identifier[7,10] name="Foo"
    body: ClassBody[11,557]
      body[0]: MethodDefinition[15,35] kind="method"
        key: Identifier[15,16] name="a"
        value: FunctionExpression[16,35]
          params: Identifier[17,20] name="lol"
          body: BlockStatement[33,35]
      body[1]: MethodDefinition[39,62] kind="method"
        key: Identifier[39,40] name="b"
        value: FunctionExpression[40,62]
          params: Identifier[41,44] name="lol"
          body: BlockStatement[60,62]
      body[2]: MethodDefinition[66,157] kind="method"
        key: Identifier[66,67] name="d"
        value: FunctionExpression[67,157]
          params[0]: Identifier[73,76] name="lol"
          params[1]: Identifier[93,97] name="lol2"
          params[2]: Identifier[114,118] name="lol3"
          params[3]: Identifier[135,139] name="lol4"
          body: BlockStatement[155,157]
      body[3]: MethodDefinition[161,263] kind="method"
        key: Identifier[161,162] name="d"
        value: FunctionExpression[162,263]
          params[0]: Identifier[168,171] name="lol"
          params[1]: Identifier[188,192] name="lol2"
          params[2]: Identifier[209,213] name="lol3"
          params[3]: Identifier[230,234] name="lol4"
          body: BlockStatement[261,263]
      body[4]: MethodDefinition[288,311] kind="method"
        key: Identifier[288,289] name="c"
        value: FunctionExpression[289,311]
          params: Identifier[290,293] name="lol"
          body: BlockStatement[309,311]
      body[5]: MethodDefinition[336,427] kind="method"
        key: Identifier[336,337] name="d"
        value: FunctionExpression[337,427]
          params[0]: Identifier[343,346] name="lol"
          params[1]: Identifier[363,367] name="lol2"
          params[2]: Identifier[384,388] name="lol3"
          params[3]: Identifier[405,409] name="lol4"
          body: BlockStatement[425,427]
      body[6]: MethodDefinition[452,543] kind="method"
        key: Identifier[452,453] name="e"
        value: FunctionExpression[453,543]
          params[0]: Identifier[459,462] name="lol"
          params[1]: Identifier[479,483] name="lol2"
          params[2]: Identifier[500,504] name="lol3"
          params[3]: Identifier[521,525] name="lol4"
          body: BlockStatement[541,543]
```

## prints {"mode":"beautify"}: code

```
class Foo {
  a(lol) {}
  b(lol) {}
  d(lol, lol2, lol3, lol4) {}
  d(lol, lol2, lol3, lol4) {}
  c(lol) {}
  d(lol, lol2, lol3, lol4) {}
  e(lol, lol2, lol3, lol4) {}
}
```

## prints {"mode":"minify"}: code

```
class Foo{a(lol){}b(lol){}d(lol,lol2,lol3,lol4){}d(lol,lol2,lol3,lol4){}c(lol){}d(lol,lol2,lol3,lol4){}e(lol,lol2,lol3,lol4){}}
```

## prints {"mode":"copy"}: code

```

class Foo {
  a(lol /*string*/) {}

  b(lol /*string*/
  ) {}

  d(
    lol /*string*/,
    lol2 /*string*/,
    lol3 /*string*/,
    lol4 /*string*/
  ) {}

  d(
    lol /*string*/,
    lol2 /*string*/,
    lol3 /*string*/,
    lol4 /*string*/
  ) /*string*/ {}

  // prettier-ignore
  c(lol /*string*/
  ) {}

  // prettier-ignore
  d(
    lol /*string*/,
    lol2 /*string*/,
    lol3 /*string*/,
    lol4 /*string*/
  ) {}

  // prettier-ignore
  e(
    lol /*string*/,
    lol2 /*string*/,
    lol3 /*string*/,
    lol4 /*string*/
  ) {} /* string*/
}

```
