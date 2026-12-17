## tokenizes: tokens

```
name[0,3] name[4,13] =[14,15] name[16,39] ([39,40] {[40,41] name[44,49] ,[49,50] name[53,63] ,[63,64] name[67,74] ,[74,75] }[76,77] )[77,78] ([78,79] )[79,80] name[82,85] name[86,96] =[97,98] name[99,122] ([122,123] {[123,124] name[125,130] ,[130,131] name[134,144] ,[144,145] name[148,155] ,[155,156] }[157,158] )[158,159] ([159,160] )[160,161] const[163,168] name[169,209] =[210,211] name[214,233] ([233,234] string[234,239|235,238]="foo" )[239,240] ([240,241] string[241,246|242,245]="bar" )[246,247] ;[247,248] if[250,252] ([253,254] true[254,258] )[258,259] {[260,261] name[264,268] .[268,269] name[269,271] =[272,273] this[274,278] .[278,279] name[279,313] ([313,314] comment[314,340|316,338|314,316]/* true[341,345] )[345,346] ;[346,347] }[348,349] const[351,356] name[357,397] =[398,399] name[400,419] ([419,420] `[420,421] template[421,425] `[425,426] )[426,427] ([427,428] string[428,433|429,432]="bar" )[433,434] ;[434,435] end=436
```

## parses: tree

```
Program[0,436] sourceType="module"
  body[0]: VariableDeclaration[0,80] kind="let"
    declarations: VariableDeclarator[4,80]
      id: Identifier[4,13] name="vgChannel"
      init: CallExpression[16,80]
        callee: CallExpression[16,78]
          callee: Identifier[16,39] name="pointPositionDefaultRef"
          arguments: ObjectExpression[40,77]
            properties[0]: Property[44,49] shorthand kind="init"
              key: Identifier[44,49] name="model"
              value: Identifier[44,49] name="model"
            properties[1]: Property[53,63] shorthand kind="init"
              key: Identifier[53,63] name="defaultPos"
              value: Identifier[53,63] name="defaultPos"
            properties[2]: Property[67,74] shorthand kind="init"
              key: Identifier[67,74] name="channel"
              value: Identifier[67,74] name="channel"
  body[1]: VariableDeclaration[82,161] kind="let"
    declarations: VariableDeclarator[86,161]
      id: Identifier[86,96] name="vgChannel2"
      init: CallExpression[99,161]
        callee: CallExpression[99,159]
          callee: Identifier[99,122] name="pointPositionDefaultRef"
          arguments: ObjectExpression[123,158]
            properties[0]: Property[125,130] shorthand kind="init"
              key: Identifier[125,130] name="model"
              value: Identifier[125,130] name="model"
            properties[1]: Property[134,144] shorthand kind="init"
              key: Identifier[134,144] name="defaultPos"
              value: Identifier[134,144] name="defaultPos"
            properties[2]: Property[148,155] shorthand kind="init"
              key: Identifier[148,155] name="channel"
              value: Identifier[148,155] name="channel"
  body[2]: VariableDeclaration[163,248] kind="const"
    declarations: VariableDeclarator[169,247]
      id: Identifier[169,209] name="bifornCringerMoshedPerplexSawderGlyphsHa"
      init: CallExpression[214,247]
        callee: CallExpression[214,240]
          callee: Identifier[214,233] name="someBigFunctionName"
          arguments: Literal[234,239] value="foo" raw="\"foo\""
        arguments: Literal[241,246] value="bar" raw="\"bar\""
  body[3]: IfStatement[250,349]
    test: Literal[254,258] value=true raw="true"
    consequent: BlockStatement[260,349]
      body: ExpressionStatement[264,347]
        expression: AssignmentExpression[264,346] operator="="
          left: MemberExpression[264,271]
            object: Identifier[264,268] name="node"
            property: Identifier[269,271] name="id"
          right: CallExpression[274,346]
            callee: MemberExpression[274,313]
              object: ThisExpression[274,278]
              property: Identifier[279,313] name="flowParseTypeAnnotatableIdentifier"
            arguments: Literal[341,345] value=true raw="true"
  body[4]: VariableDeclaration[351,435] kind="const"
    declarations: VariableDeclarator[357,434]
      id: Identifier[357,397] name="bifornCringerMoshedPerplexSawderGlyphsHb"
      init: CallExpression[400,434]
        callee: CallExpression[400,427]
          callee: Identifier[400,419] name="someBigFunctionName"
          arguments: TemplateLiteral[420,426]
            quasis: TemplateElement[421,425] value={"raw":"foo\n","cooked":"foo\n"} tail
        arguments: Literal[428,433] value="bar" raw="\"bar\""
```

## prints {"mode":"beautify"}: code

```
let vgChannel =
  pointPositionDefaultRef({
    model: model,
    defaultPos: defaultPos,
    channel: channel,
  })();

let vgChannel2 =
  pointPositionDefaultRef({
    model: model,
    defaultPos: defaultPos,
    channel: channel,
  })();

const bifornCringerMoshedPerplexSawderGlyphsHa =
  someBigFunctionName("foo")("bar");

if (true) {
  node.id = this.flowParseTypeAnnotatableIdentifier(true);
}

const bifornCringerMoshedPerplexSawderGlyphsHb = someBigFunctionName(`foo
`)("bar");
```

## prints {"mode":"minify"}: code

```
let vgChannel=pointPositionDefaultRef({model:model,defaultPos:defaultPos,channel:channel})();let vgChannel2=pointPositionDefaultRef({model:model,defaultPos:defaultPos,channel:channel})();const bifornCringerMoshedPerplexSawderGlyphsHa=someBigFunctionName("foo")("bar");if(true){node.id=this.flowParseTypeAnnotatableIdentifier(true)}const bifornCringerMoshedPerplexSawderGlyphsHb=someBigFunctionName(`foo\n`)("bar");
```

## prints {"mode":"copy"}: code

```
let vgChannel = pointPositionDefaultRef({
  model,
  defaultPos,
  channel,
})()

let vgChannel2 = pointPositionDefaultRef({ model,
  defaultPos,
  channel,
})()

const bifornCringerMoshedPerplexSawderGlyphsHa =
  someBigFunctionName("foo")("bar");

if (true) {
  node.id = this.flowParseTypeAnnotatableIdentifier(/*allowPrimitiveOverride*/ true);
}

const bifornCringerMoshedPerplexSawderGlyphsHb = someBigFunctionName(`foo
`)("bar");

```
