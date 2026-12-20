## tokenizes: tokens

```
name[0,2] .[2,3] name[3,6] ([6,7] string[7,21|8,20]="option:first" )[21,22] .[25,26] name[26,32] ([32,33] string[33,46|34,45]="be.selected" )[46,47] .[50,51] name[51,54] ([54,55] string[55,67|56,66]="have.value" ,[67,68] string[69,80|70,79]="Metallica" )[80,81] name[83,85] .[85,86] name[86,89] ([89,90] string[90,98|91,97]=".ready" )[98,99] .[102,103] name[103,109] ([109,110] string[110,121|111,120]="have.text" ,[121,122] string[123,128|124,127]="FOO" )[128,129] .[132,133] name[133,139] ([139,140] string[140,150|141,149]="have.css" ,[150,151] string[152,159|153,158]="color" ,[159,160] string[161,167|162,166]="#aaa" )[167,168] ;[168,169] end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body[0]: ExpressionStatement[0,81]
    expression: CallExpression[0,81]
      callee: MemberExpression[0,54]
        object: CallExpression[0,47]
          callee: MemberExpression[0,32]
            object: CallExpression[0,22]
              callee: MemberExpression[0,6]
                object: Identifier[0,2] name="cy"
                property: Identifier[3,6] name="get"
              arguments: Literal[7,21] value="option:first" raw="'option:first'"
            property: Identifier[26,32] name="should"
          arguments: Literal[33,46] value="be.selected" raw="'be.selected'"
        property: Identifier[51,54] name="and"
      arguments[0]: Literal[55,67] value="have.value" raw="'have.value'"
      arguments[1]: Literal[69,80] value="Metallica" raw="'Metallica'"
  body[1]: ExpressionStatement[83,169]
    expression: CallExpression[83,168]
      callee: MemberExpression[83,139]
        object: CallExpression[83,129]
          callee: MemberExpression[83,109]
            object: CallExpression[83,99]
              callee: MemberExpression[83,89]
                object: Identifier[83,85] name="cy"
                property: Identifier[86,89] name="get"
              arguments: Literal[90,98] value=".ready" raw="\".ready\""
            property: Identifier[103,109] name="should"
          arguments[0]: Literal[110,121] value="have.text" raw="\"have.text\""
          arguments[1]: Literal[123,128] value="FOO" raw="\"FOO\""
        property: Identifier[133,139] name="should"
      arguments[0]: Literal[140,150] value="have.css" raw="\"have.css\""
      arguments[1]: Literal[152,159] value="color" raw="\"color\""
      arguments[2]: Literal[161,167] value="#aaa" raw="\"#aaa\""
```

## prints {"mode":"beautify"}: code

```
cy.get("option:first").should("be.selected").and("have.value", "Metallica");

cy.get(".ready").should("have.text", "FOO").should("have.css", "color", "#aaa");
```

## prints {"mode":"minify"}: code

```
cy.get("option:first").should("be.selected").and("have.value","Metallica");cy.get(".ready").should("have.text","FOO").should("have.css","color","#aaa");
```

## prints {"mode":"copy"}: code

```
cy.get('option:first')
  .should('be.selected')
  .and('have.value', 'Metallica')

cy.get(".ready")
  .should("have.text", "FOO")
  .should("have.css", "color", "#aaa");

```
