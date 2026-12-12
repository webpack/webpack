## tokenizes: tokens

```
name[0,5] ([5,6] name[9,15] ([15,16] [[16,17] string[22,25|23,24]="(" ,[25,26] name[31,37] ([37,38] name[45,52] .[52,53] name[53,61] ,[61,62] name[69,75] ([75,76] [[76,77] name[77,81] ,[81,82] name[83,87] ([87,88] name[88,94] ([94,95] [[95,96] string[96,99|97,98]="," ,[99,100] name[101,105] ][105,106] )[106,107] ,[107,108] name[109,116] )[116,117] ][117,118] )[118,119] )[124,125] ,[125,126] name[131,138] .[138,139] name[139,152] ?[153,154] string[155,158|156,157]="," :[159,160] string[161,163|162,162]="" ,[163,164] name[169,173] ,[173,174] string[179,182|180,181]=")" ][185,186] )[186,187] ,[187,188] {[191,192] name[192,203] :[203,204] true[205,209] }[209,210] )[211,212] end=213
```

## parses: tree

```
Program[0,213] sourceType="module"
  body: ExpressionStatement[0,212]
    expression: CallExpression[0,212]
      callee: Identifier[0,5] name="group"
      arguments[0]: CallExpression[9,187]
        callee: Identifier[9,15] name="concat"
        arguments: ArrayExpression[16,186]
          elements[0]: Literal[22,25] value="(" raw="\"(\""
          elements[1]: CallExpression[31,125]
            callee: Identifier[31,37] name="indent"
            arguments[0]: MemberExpression[45,61]
              object: Identifier[45,52] name="options"
              property: Identifier[53,61] name="tabWidth"
            arguments[1]: CallExpression[69,119]
              callee: Identifier[69,75] name="concat"
              arguments: ArrayExpression[76,118]
                elements[0]: Identifier[77,81] name="line"
                elements[1]: CallExpression[83,117]
                  callee: Identifier[83,87] name="join"
                  arguments[0]: CallExpression[88,107]
                    callee: Identifier[88,94] name="concat"
                    arguments: ArrayExpression[95,106]
                      elements[0]: Literal[96,99] value="," raw="\",\""
                      elements[1]: Identifier[101,105] name="line"
                  arguments[1]: Identifier[109,116] name="printed"
          elements[2]: ConditionalExpression[131,163]
            test: MemberExpression[131,152]
              object: Identifier[131,138] name="options"
              property: Identifier[139,152] name="trailingComma"
            consequent: Literal[155,158] value="," raw="\",\""
            alternate: Literal[161,163] raw="\"\""
          elements[3]: Identifier[169,173] name="line"
          elements[4]: Literal[179,182] value=")" raw="\")\""
      arguments[1]: ObjectExpression[191,210]
        properties: Property[192,209] kind="init"
          key: Identifier[192,203] name="shouldBreak"
          value: Literal[205,209] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
group(
  concat(
    [
      "(",
      indent(
        options.tabWidth,
        concat([line, join(concat([",", line]), printed)])
      ),
      options.trailingComma ? "," : "",
      line,
      ")"
    ]
  ),
  { shouldBreak: true }
);
```

## prints {"mode":"minify"}: code

```
group(concat(["(",indent(options.tabWidth,concat([line,join(concat([",",line]),printed)])),options.trailingComma?",":"",line,")"]),{shouldBreak:true});
```

## prints {"mode":"copy"}: code

```
group(
  concat([
    "(",
    indent(
      options.tabWidth,
      concat([line, join(concat([",", line]), printed)])
    ),
    options.trailingComma ? "," : "",
    line,
    ")"
  ]),
  {shouldBreak: true}
)

```
