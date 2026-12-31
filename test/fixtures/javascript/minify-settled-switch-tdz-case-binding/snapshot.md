## tokenizes: tokens

```
try[0,3] {[3,4] switch[4,10] ([10,11] true[11,15] )[15,16] {[16,17] case[17,21] name[22,23] ==/!=/===/!==[23,25] num[25,26] :[26,27] name[27,34] .[34,35] name[35,38] ([38,39] string[39,44|40,43]="bad" )[44,45] ;[45,46] break[46,51] ;[51,52] case[52,56] false[57,62] :[62,63] name[63,66] name[67,68] =[68,69] num[69,70] }[70,71] }[71,72] catch[72,77] ([77,78] name[78,79] )[79,80] {[80,81] name[81,88] .[88,89] name[89,92] ([92,93] name[93,94] instanceof[95,105] name[106,120] )[120,121] }[121,122] end=123
```

## parses: tree

```
Program[0,123] sourceType="module"
  body: TryStatement[0,122]
    block: BlockStatement[3,72]
      body: SwitchStatement[4,71]
        discriminant: Literal[11,15] value=true raw="true"
        cases[0]: SwitchCase[17,52]
          test: BinaryExpression[22,26] operator="=="
            left: Identifier[22,23] name="i"
            right: Literal[25,26] value=1 raw="1"
          consequent[0]: ExpressionStatement[27,46]
            expression: CallExpression[27,45]
              callee: MemberExpression[27,38]
                object: Identifier[27,34] name="console"
                property: Identifier[35,38] name="log"
              arguments: Literal[39,44] value="bad" raw="'bad'"
          consequent[1]: BreakStatement[46,52]
        cases[1]: SwitchCase[52,70]
          test: Literal[57,62] value=false raw="false"
          consequent: VariableDeclaration[63,70] kind="let"
            declarations: VariableDeclarator[67,70]
              id: Identifier[67,68] name="i"
              init: Literal[69,70] value=1 raw="1"
    handler: CatchClause[72,122]
      param: Identifier[78,79] name="e"
      body: BlockStatement[80,122]
        body: ExpressionStatement[81,121]
          expression: CallExpression[81,121]
            callee: MemberExpression[81,92]
              object: Identifier[81,88] name="console"
              property: Identifier[89,92] name="log"
            arguments: BinaryExpression[93,120] operator="instanceof"
              left: Identifier[93,94] name="e"
              right: Identifier[106,120] name="ReferenceError"
```

## prints {"mode":"beautify"}: code

```
try {
  switch (true) {
    case i == 1:
      console.log("bad");
      break;
    case false:
      let i = 1;
  }
} catch (e) {
  console.log(e instanceof ReferenceError);
}
```

## prints {"mode":"minify"}: code

```
try{switch(true){case i==1:console.log("bad");break;case false:let i=1}}catch(e){console.log(e instanceof ReferenceError)}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
try{switch(!0){case i==1:console.log(`bad`);break;let i=1}}catch(e){console.log(e instanceof ReferenceError)}
```

## prints {"mode":"copy"}: code

```
try{switch(true){case i==1:console.log('bad');break;case false:let i=1}}catch(e){console.log(e instanceof ReferenceError)}

```
