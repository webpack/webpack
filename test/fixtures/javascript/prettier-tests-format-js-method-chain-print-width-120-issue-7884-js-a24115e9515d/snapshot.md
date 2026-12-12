## tokenizes: tokens

```
name[4,6] .[6,7] name[7,10] ([10,11] string[11,19|12,18]=".ready" )[19,20] .[27,28] name[28,34] ([34,35] string[35,46|36,45]="have.text" ,[46,47] string[48,55|49,54]="READY" )[55,56] .[63,64] name[64,70] ([70,71] string[71,81|72,80]="have.css" ,[81,82] string[83,101|84,100]="background-color" ,[101,102] string[103,123|104,122]="rgb(136, 228, 229)" )[123,124] ;[124,125] name[130,132] .[132,133] name[133,136] ([136,137] string[137,147|138,146]=".pending" )[147,148] .[155,156] name[156,162] ([162,163] string[163,174|164,173]="have.text" ,[174,175] string[176,185|177,184]="PENDING" )[185,186] .[193,194] name[194,200] ([200,201] string[201,211|202,210]="have.css" ,[211,212] string[213,231|214,230]="background-color" ,[231,232] string[233,252|234,251]="rgb(253, 212, 90)" )[252,253] ;[253,254] name[259,261] .[261,262] name[262,265] ([265,266] string[266,273|267,272]=".live" )[273,274] .[281,282] name[282,288] ([288,289] string[289,300|290,299]="have.text" ,[300,301] string[302,308|303,307]="LIVE" )[308,309] .[316,317] name[317,323] ([323,324] string[324,334|325,333]="have.css" ,[334,335] string[336,354|337,353]="background-color" ,[354,355] string[356,376|357,375]="rgb(175, 221, 255)" )[376,377] ;[377,378] name[383,385] .[385,386] name[386,389] ([389,390] string[390,398|391,397]=".draft" )[398,399] .[406,407] name[407,413] ([413,414] string[414,425|415,424]="have.text" ,[425,426] string[427,434|428,433]="DRAFT" )[434,435] .[442,443] name[443,449] ([449,450] string[450,460|451,459]="have.css" ,[460,461] string[462,480|463,479]="background-color" ,[480,481] string[482,502|483,501]="rgb(255, 181, 181)" )[502,503] ;[503,504] name[509,511] .[511,512] name[512,515] ([515,516] string[516,528|517,527]=".scheduled" )[528,529] .[536,537] name[537,543] ([543,544] string[544,555|545,554]="have.text" ,[555,556] string[557,568|558,567]="SCHEDULED" )[568,569] .[576,577] name[577,583] ([583,584] string[584,594|585,593]="have.css" ,[594,595] string[596,614|597,613]="background-color" ,[614,615] string[616,636|617,635]="rgb(222, 222, 222)" )[636,637] ;[637,638] end=639
```

## parses: tree

```
Program[0,639] sourceType="module"
  body[0]: ExpressionStatement[4,125]
    expression: CallExpression[4,124]
      callee: MemberExpression[4,70]
        object: CallExpression[4,56]
          callee: MemberExpression[4,34]
            object: CallExpression[4,20]
              callee: MemberExpression[4,10]
                object: Identifier[4,6] name="cy"
                property: Identifier[7,10] name="get"
              arguments: Literal[11,19] value=".ready" raw="\".ready\""
            property: Identifier[28,34] name="should"
          arguments[0]: Literal[35,46] value="have.text" raw="\"have.text\""
          arguments[1]: Literal[48,55] value="READY" raw="\"READY\""
        property: Identifier[64,70] name="should"
      arguments[0]: Literal[71,81] value="have.css" raw="\"have.css\""
      arguments[1]: Literal[83,101] value="background-color" raw="\"background-color\""
      arguments[2]: Literal[103,123] value="rgb(136, 228, 229)" raw="\"rgb(136, 228, 229)\""
  body[1]: ExpressionStatement[130,254]
    expression: CallExpression[130,253]
      callee: MemberExpression[130,200]
        object: CallExpression[130,186]
          callee: MemberExpression[130,162]
            object: CallExpression[130,148]
              callee: MemberExpression[130,136]
                object: Identifier[130,132] name="cy"
                property: Identifier[133,136] name="get"
              arguments: Literal[137,147] value=".pending" raw="\".pending\""
            property: Identifier[156,162] name="should"
          arguments[0]: Literal[163,174] value="have.text" raw="\"have.text\""
          arguments[1]: Literal[176,185] value="PENDING" raw="\"PENDING\""
        property: Identifier[194,200] name="should"
      arguments[0]: Literal[201,211] value="have.css" raw="\"have.css\""
      arguments[1]: Literal[213,231] value="background-color" raw="\"background-color\""
      arguments[2]: Literal[233,252] value="rgb(253, 212, 90)" raw="\"rgb(253, 212, 90)\""
  body[2]: ExpressionStatement[259,378]
    expression: CallExpression[259,377]
      callee: MemberExpression[259,323]
        object: CallExpression[259,309]
          callee: MemberExpression[259,288]
            object: CallExpression[259,274]
              callee: MemberExpression[259,265]
                object: Identifier[259,261] name="cy"
                property: Identifier[262,265] name="get"
              arguments: Literal[266,273] value=".live" raw="\".live\""
            property: Identifier[282,288] name="should"
          arguments[0]: Literal[289,300] value="have.text" raw="\"have.text\""
          arguments[1]: Literal[302,308] value="LIVE" raw="\"LIVE\""
        property: Identifier[317,323] name="should"
      arguments[0]: Literal[324,334] value="have.css" raw="\"have.css\""
      arguments[1]: Literal[336,354] value="background-color" raw="\"background-color\""
      arguments[2]: Literal[356,376] value="rgb(175, 221, 255)" raw="\"rgb(175, 221, 255)\""
  body[3]: ExpressionStatement[383,504]
    expression: CallExpression[383,503]
      callee: MemberExpression[383,449]
        object: CallExpression[383,435]
          callee: MemberExpression[383,413]
            object: CallExpression[383,399]
              callee: MemberExpression[383,389]
                object: Identifier[383,385] name="cy"
                property: Identifier[386,389] name="get"
              arguments: Literal[390,398] value=".draft" raw="\".draft\""
            property: Identifier[407,413] name="should"
          arguments[0]: Literal[414,425] value="have.text" raw="\"have.text\""
          arguments[1]: Literal[427,434] value="DRAFT" raw="\"DRAFT\""
        property: Identifier[443,449] name="should"
      arguments[0]: Literal[450,460] value="have.css" raw="\"have.css\""
      arguments[1]: Literal[462,480] value="background-color" raw="\"background-color\""
      arguments[2]: Literal[482,502] value="rgb(255, 181, 181)" raw="\"rgb(255, 181, 181)\""
  body[4]: ExpressionStatement[509,638]
    expression: CallExpression[509,637]
      callee: MemberExpression[509,583]
        object: CallExpression[509,569]
          callee: MemberExpression[509,543]
            object: CallExpression[509,529]
              callee: MemberExpression[509,515]
                object: Identifier[509,511] name="cy"
                property: Identifier[512,515] name="get"
              arguments: Literal[516,528] value=".scheduled" raw="\".scheduled\""
            property: Identifier[537,543] name="should"
          arguments[0]: Literal[544,555] value="have.text" raw="\"have.text\""
          arguments[1]: Literal[557,568] value="SCHEDULED" raw="\"SCHEDULED\""
        property: Identifier[577,583] name="should"
      arguments[0]: Literal[584,594] value="have.css" raw="\"have.css\""
      arguments[1]: Literal[596,614] value="background-color" raw="\"background-color\""
      arguments[2]: Literal[616,636] value="rgb(222, 222, 222)" raw="\"rgb(222, 222, 222)\""
```

## prints {"mode":"beautify"}: code

```
cy.get(".ready").should("have.text", "READY").should(
  "have.css",
  "background-color",
  "rgb(136, 228, 229)"
);
cy.get(".pending").should("have.text", "PENDING").should(
  "have.css",
  "background-color",
  "rgb(253, 212, 90)"
);
cy.get(".live").should("have.text", "LIVE").should(
  "have.css",
  "background-color",
  "rgb(175, 221, 255)"
);
cy.get(".draft").should("have.text", "DRAFT").should(
  "have.css",
  "background-color",
  "rgb(255, 181, 181)"
);
cy.get(".scheduled").should("have.text", "SCHEDULED").should(
  "have.css",
  "background-color",
  "rgb(222, 222, 222)"
);
```

## prints {"mode":"minify"}: code

```
cy.get(".ready").should("have.text","READY").should("have.css","background-color","rgb(136, 228, 229)");cy.get(".pending").should("have.text","PENDING").should("have.css","background-color","rgb(253, 212, 90)");cy.get(".live").should("have.text","LIVE").should("have.css","background-color","rgb(175, 221, 255)");cy.get(".draft").should("have.text","DRAFT").should("have.css","background-color","rgb(255, 181, 181)");cy.get(".scheduled").should("have.text","SCHEDULED").should("have.css","background-color","rgb(222, 222, 222)");
```

## prints {"mode":"copy"}: code

```
    cy.get(".ready")
      .should("have.text", "READY")
      .should("have.css", "background-color", "rgb(136, 228, 229)");
    cy.get(".pending")
      .should("have.text", "PENDING")
      .should("have.css", "background-color", "rgb(253, 212, 90)");
    cy.get(".live")
      .should("have.text", "LIVE")
      .should("have.css", "background-color", "rgb(175, 221, 255)");
    cy.get(".draft")
      .should("have.text", "DRAFT")
      .should("have.css", "background-color", "rgb(255, 181, 181)");
    cy.get(".scheduled")
      .should("have.text", "SCHEDULED")
      .should("have.css", "background-color", "rgb(222, 222, 222)");

```
