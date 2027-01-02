## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,25] )[25,26] {[27,28] name[30,37] .[37,38] name[38,41] ([41,42] string[42,51|43,50]="shadow " +/-[52,53] name[54,63] )[63,64] ;[64,65] }[66,67] name[68,74] ([74,75] {[75,76] name[78,86] ([86,87] )[87,88] {[89,90] name[93,100] .[100,101] name[101,104] ([104,105] string[105,114|106,113]="convert" )[114,115] ;[115,116] return[119,125] string[126,133|127,132]="local" ;[133,134] }[136,137] }[138,139] )[139,140] ;[140,141] with[142,146] ([147,148] {[148,149] name[150,159] :[159,160] string[161,169|162,168]="inside" }[170,171] )[171,172] {[173,174] name[176,183] .[183,184] name[184,187] ([187,188] string[188,195|189,194]="with " +/-[196,197] name[198,207] )[207,208] ;[208,209] }[210,211] name[212,219] .[219,220] name[220,223] ([223,224] string[224,233|225,232]="effect " +/-[234,235] void[236,240] name[241,248] .[248,249] name[249,252] ([252,253] string[253,261|254,260]="effect" )[261,262] )[262,263] ;[263,264] name[265,272] .[272,273] name[273,276] ([276,277] name[277,286] +/-[287,288] string[289,300|290,299]=" reversed" )[300,301] ;[301,302] end=303
```

## parses: tree

```
Program[0,303] sourceType="script"
  body[0]: FunctionDeclaration[0,67]
    id: Identifier[9,15] name="shadow"
    params: Identifier[16,25] name="undefined"
    body: BlockStatement[27,67]
      body: ExpressionStatement[30,65]
        expression: CallExpression[30,64]
          callee: MemberExpression[30,41]
            object: Identifier[30,37] name="console"
            property: Identifier[38,41] name="log"
          arguments: BinaryExpression[42,63] operator="+"
            left: Literal[42,51] value="shadow " raw="\"shadow \""
            right: Identifier[54,63] name="undefined"
  body[1]: ExpressionStatement[68,141]
    expression: CallExpression[68,140]
      callee: Identifier[68,74] name="shadow"
      arguments: ObjectExpression[75,139]
        properties: Property[78,137] method kind="init"
          key: Identifier[78,86] name="toString"
          value: FunctionExpression[86,137]
            body: BlockStatement[89,137]
              body[0]: ExpressionStatement[93,116]
                expression: CallExpression[93,115]
                  callee: MemberExpression[93,104]
                    object: Identifier[93,100] name="console"
                    property: Identifier[101,104] name="log"
                  arguments: Literal[105,114] value="convert" raw="\"convert\""
              body[1]: ReturnStatement[119,134]
                argument: Literal[126,133] value="local" raw="\"local\""
  body[2]: WithStatement[142,211]
    object: ObjectExpression[148,171]
      properties: Property[150,169] kind="init"
        key: Identifier[150,159] name="undefined"
        value: Literal[161,169] value="inside" raw="\"inside\""
    body: BlockStatement[173,211]
      body: ExpressionStatement[176,209]
        expression: CallExpression[176,208]
          callee: MemberExpression[176,187]
            object: Identifier[176,183] name="console"
            property: Identifier[184,187] name="log"
          arguments: BinaryExpression[188,207] operator="+"
            left: Literal[188,195] value="with " raw="\"with \""
            right: Identifier[198,207] name="undefined"
  body[3]: ExpressionStatement[212,264]
    expression: CallExpression[212,263]
      callee: MemberExpression[212,223]
        object: Identifier[212,219] name="console"
        property: Identifier[220,223] name="log"
      arguments: BinaryExpression[224,262] operator="+"
        left: Literal[224,233] value="effect " raw="\"effect \""
        right: UnaryExpression[236,262] prefix operator="void"
          argument: CallExpression[241,262]
            callee: MemberExpression[241,252]
              object: Identifier[241,248] name="console"
              property: Identifier[249,252] name="log"
            arguments: Literal[253,261] value="effect" raw="\"effect\""
  body[4]: ExpressionStatement[265,302]
    expression: CallExpression[265,301]
      callee: MemberExpression[265,276]
        object: Identifier[265,272] name="console"
        property: Identifier[273,276] name="log"
      arguments: BinaryExpression[277,300] operator="+"
        left: Identifier[277,286] name="undefined"
        right: Literal[289,300] value=" reversed" raw="\" reversed\""
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (10:0)
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"sourceType":"script","ecma":2020}: code

```
function shadow(undefined){console.log(`shadow `+undefined)}shadow({toString:()=>(console.log(`convert`),`local`)});with({undefined:`inside`})console.log(`with `+undefined);console.log(`effect `+void console.log(`effect`)),console.log(undefined+` reversed`);
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false,"sourceType":"script","ecma":2020}: code

```
function shadow(undefined){console.log("shadow "+undefined)}shadow({toString(){console.log("convert");return"local"}});with({undefined:"inside"}){console.log("with "+undefined)}console.log("effect "+void console.log("effect"));console.log(undefined+" reversed");
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
function shadow(undefined){console.log(`shadow `+undefined)}shadow({toString:()=>(console.log(`convert`),`local`)});with({undefined:`inside`})console.log(`with `+undefined);console.log(`effect `+void console.log(`effect`)),console.log(undefined+` reversed`);
```
