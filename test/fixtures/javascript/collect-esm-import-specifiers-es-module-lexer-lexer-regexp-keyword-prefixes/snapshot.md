## tokenizes: tokens

```
name[7,8] :[8,9] while[10,15] ([16,17] true[17,21] )[21,22] {[23,24] if[33,35] ([36,37] name[37,40] )[40,41] break[42,47] /[56,57] import[57,63] ([63,64] string[64,67|65,66]="a" )[67,68] /[68,69] .[69,70] name[70,74] ([74,75] name[75,78] )[78,79] ||[80,82] name[83,86] ([86,87] )[87,88] if[97,99] ([100,101] name[101,104] )[104,105] continue[106,114] /[123,124] import[124,130] ([130,131] string[131,134|132,133]="b" )[134,135] /[135,136] .[136,137] name[137,141] ([141,142] name[142,145] )[145,146] ||[147,149] name[150,153] ([153,154] )[154,155] if[164,166] ([167,168] name[168,171] )[171,172] break[173,178] name[179,180] /[189,190] import[190,196] ([196,197] string[197,200|198,199]="c" )[200,201] /[201,202] .[202,203] name[203,207] ([207,208] name[208,211] )[211,212] ||[213,215] name[216,219] ([219,220] )[220,221] if[230,232] ([233,234] name[234,237] )[237,238] continue[239,247] name[248,249] /[258,259] import[259,265] ([265,266] string[266,269|267,268]="d" )[269,270] /[270,271] .[271,272] name[272,276] ([276,277] name[277,280] )[280,281] ||[282,284] name[285,288] ([288,289] )[289,290] }[297,298] end=303
```

## parses: tree

```
Program[0,303] sourceType="module"
  body: LabeledStatement[7,298]
    label: Identifier[7,8] name="x"
    body: WhileStatement[10,298]
      test: Literal[17,21] value=true raw="true"
      body: BlockStatement[23,298]
        body[0]: IfStatement[33,47]
          test: Identifier[37,40] name="foo"
          consequent: BreakStatement[42,47]
        body[1]: ExpressionStatement[56,88]
          expression: LogicalExpression[56,88] operator="||"
            left: CallExpression[56,79]
              callee: MemberExpression[56,74]
                object: Literal[56,69] raw="/import(\"a\")/"
                property: Identifier[70,74] name="test"
              arguments: Identifier[75,78] name="bar"
            right: CallExpression[83,88]
              callee: Identifier[83,86] name="baz"
        body[2]: IfStatement[97,114]
          test: Identifier[101,104] name="foo"
          consequent: ContinueStatement[106,114]
        body[3]: ExpressionStatement[123,155]
          expression: LogicalExpression[123,155] operator="||"
            left: CallExpression[123,146]
              callee: MemberExpression[123,141]
                object: Literal[123,136] raw="/import(\"b\")/"
                property: Identifier[137,141] name="test"
              arguments: Identifier[142,145] name="bar"
            right: CallExpression[150,155]
              callee: Identifier[150,153] name="baz"
        body[4]: IfStatement[164,180]
          test: Identifier[168,171] name="foo"
          consequent: BreakStatement[173,180]
            label: Identifier[179,180] name="x"
        body[5]: ExpressionStatement[189,221]
          expression: LogicalExpression[189,221] operator="||"
            left: CallExpression[189,212]
              callee: MemberExpression[189,207]
                object: Literal[189,202] raw="/import(\"c\")/"
                property: Identifier[203,207] name="test"
              arguments: Identifier[208,211] name="bar"
            right: CallExpression[216,221]
              callee: Identifier[216,219] name="baz"
        body[6]: IfStatement[230,249]
          test: Identifier[234,237] name="foo"
          consequent: ContinueStatement[239,249]
            label: Identifier[248,249] name="x"
        body[7]: ExpressionStatement[258,290]
          expression: LogicalExpression[258,290] operator="||"
            left: CallExpression[258,281]
              callee: MemberExpression[258,276]
                object: Literal[258,271] raw="/import(\"d\")/"
                property: Identifier[272,276] name="test"
              arguments: Identifier[277,280] name="bar"
            right: CallExpression[285,290]
              callee: Identifier[285,288] name="baz"
```

## prints {"mode":"beautify"}: code

```
x: while (true) {
  if (foo) break;
  /import("a")/.test(bar) || baz();
  if (foo) continue;
  /import("b")/.test(bar) || baz();
  if (foo) break x;
  /import("c")/.test(bar) || baz();
  if (foo) continue x;
  /import("d")/.test(bar) || baz();
}
```

## prints {"mode":"minify"}: code

```
x:while(true){if(foo)break;/import("a")/.test(bar)||baz();if(foo)continue;/import("b")/.test(bar)||baz();if(foo)break x;/import("c")/.test(bar)||baz();if(foo)continue x;/import("d")/.test(bar)||baz()}
```

## prints {"mode":"copy"}: code

```

      x: while (true) {
        if (foo) break
        /import("a")/.test(bar) || baz()
        if (foo) continue
        /import("b")/.test(bar) || baz()
        if (foo) break x
        /import("c")/.test(bar) || baz()
        if (foo) continue x
        /import("d")/.test(bar) || baz()
      }
    
```
