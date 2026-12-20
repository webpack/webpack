## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] return[19,25] name[26,27] .[32,33] name[33,34] ([34,35] )[35,36] .[41,42] name[42,43] ([43,44] )[44,45] comment[50,60|52,60|50,52]// ?.[65,67] name[67,68] ([68,69] )[69,70] }[71,72] name[74,80] .[83,84] name[84,95] ([95,96] string[96,109|97,108]="Hello World" )[109,110] .[113,114] name[114,128] ([128,129] string[129,134|130,133]="Foo" ,[134,135] {[136,137] name[138,141] :[141,142] name[143,146] }[147,148] )[148,149] comment[153,174|155,174|153,155]// .[177,178] name[178,192] ([192,193] name[193,199] )[199,200] ?.[204,206] name[206,209] ([209,210] ([210,211] )[211,212] =>[213,215] name[216,223] .[223,224] name[224,227] ([227,228] string[228,233|229,232]="Bar" )[233,234] )[234,235] ;[235,236] name[238,245] .[249,250] name[250,261] ([261,262] string[262,275|263,274]="Hello World" )[275,276] comment[280,294|282,294|280,282]// ?.[297,299] name[299,313] ([313,314] string[314,319|315,318]="Foo" ,[319,320] {[321,322] name[323,326] :[326,327] name[328,331] }[332,333] )[333,334] comment[338,359|340,359|338,340]// .[362,363] name[363,377] ([377,378] name[378,384] )[384,385] ?.[389,391] name[391,394] ([394,395] ([395,396] )[396,397] =>[398,400] name[401,408] .[408,409] name[409,412] ([412,413] string[413,418|414,417]="Bar" )[418,419] )[419,420] ;[420,421] name[423,426] .[426,427] name[427,430] .[430,431] name[431,434] ?.[438,440] name[440,451] ([451,452] string[452,465|453,464]="Hello World" )[465,466] comment[470,484|472,484|470,472]// .[487,488] name[488,491] .[491,492] name[492,495] .[495,496] name[496,510] ([510,511] string[511,516|512,515]="Foo" ,[516,517] {[518,519] name[520,523] :[523,524] name[525,528] }[529,530] )[530,531] .[535,536] name[536,550] ([550,551] name[551,557] )[557,558] ?.[561,563] name[563,566] .[566,567] name[567,570] ([570,571] ([571,572] )[572,573] =>[574,576] name[577,584] .[584,585] name[585,588] ([588,589] string[589,594|590,593]="Bar" )[594,595] )[595,596] ;[596,597] ([599,600] name[600,613] ?[614,615] name[616,624] :[625,626] name[627,635] )[635,636] comment[638,652|640,652|638,640]// .[653,654] name[654,665] ([665,666] string[666,679|667,678]="Hello World" )[679,680] ?.[684,686] name[686,700] ([700,701] string[701,706|702,705]="Foo" ,[706,707] {[708,709] name[710,713] :[713,714] name[715,718] }[719,720] )[720,721] comment[722,733|724,733|722,724]// .[736,737] name[737,740] ([740,741] ([741,742] )[742,743] =>[744,746] name[747,754] .[754,755] name[755,758] ([758,759] string[759,764|760,763]="Bar" )[764,765] )[765,766] ;[766,767] comment[768,778|770,778|768,770]// end=779
```

## parses: tree

```
Program[0,779] sourceType="module"
  body[0]: FunctionDeclaration[0,72]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[15,72]
      body: ReturnStatement[19,70]
        argument: ChainExpression[26,70]
          expression: CallExpression[26,70]
            callee: MemberExpression[26,68] optional
              object: CallExpression[26,45]
                callee: MemberExpression[26,43]
                  object: CallExpression[26,36]
                    callee: MemberExpression[26,34]
                      object: Identifier[26,27] name="a"
                      property: Identifier[33,34] name="b"
                  property: Identifier[42,43] name="c"
              property: Identifier[67,68] name="d"
  body[1]: ExpressionStatement[74,236]
    expression: ChainExpression[74,235]
      expression: CallExpression[74,235]
        callee: MemberExpression[74,209] optional
          object: CallExpression[74,200]
            callee: MemberExpression[74,192]
              object: CallExpression[74,149]
                callee: MemberExpression[74,128]
                  object: CallExpression[74,110]
                    callee: MemberExpression[74,95]
                      object: Identifier[74,80] name="fooBar"
                      property: Identifier[84,95] name="doSomething"
                    arguments: Literal[96,109] value="Hello World" raw="\"Hello World\""
                  property: Identifier[114,128] name="doAnotherThing"
                arguments[0]: Literal[129,134] value="Foo" raw="\"Foo\""
                arguments[1]: ObjectExpression[136,148]
                  properties: Property[138,146] kind="init"
                    key: Identifier[138,141] name="foo"
                    value: Identifier[143,146] name="bar"
              property: Identifier[178,192] name="doOneMoreThing"
            arguments: Identifier[193,199] name="config"
          property: Identifier[206,209] name="run"
        arguments: ArrowFunctionExpression[210,234] expression
          body: CallExpression[216,234]
            callee: MemberExpression[216,227]
              object: Identifier[216,223] name="console"
              property: Identifier[224,227] name="log"
            arguments: Literal[228,233] value="Bar" raw="\"Bar\""
  body[2]: ExpressionStatement[238,421]
    expression: ChainExpression[238,420]
      expression: CallExpression[238,420]
        callee: MemberExpression[238,394] optional
          object: CallExpression[238,385]
            callee: MemberExpression[238,377]
              object: CallExpression[238,334]
                callee: MemberExpression[238,313] optional
                  object: CallExpression[238,276]
                    callee: MemberExpression[238,261]
                      object: Identifier[238,245] name="bigDeal"
                      property: Identifier[250,261] name="doSomething"
                    arguments: Literal[262,275] value="Hello World" raw="\"Hello World\""
                  property: Identifier[299,313] name="doAnotherThing"
                arguments[0]: Literal[314,319] value="Foo" raw="\"Foo\""
                arguments[1]: ObjectExpression[321,333]
                  properties: Property[323,331] kind="init"
                    key: Identifier[323,326] name="foo"
                    value: Identifier[328,331] name="bar"
              property: Identifier[363,377] name="doOneMoreThing"
            arguments: Identifier[378,384] name="config"
          property: Identifier[391,394] name="run"
        arguments: ArrowFunctionExpression[395,419] expression
          body: CallExpression[401,419]
            callee: MemberExpression[401,412]
              object: Identifier[401,408] name="console"
              property: Identifier[409,412] name="log"
            arguments: Literal[413,418] value="Bar" raw="\"Bar\""
  body[3]: ExpressionStatement[423,597]
    expression: ChainExpression[423,596]
      expression: CallExpression[423,596]
        callee: MemberExpression[423,570]
          object: MemberExpression[423,566] optional
            object: CallExpression[423,558]
              callee: MemberExpression[423,550]
                object: CallExpression[423,531]
                  callee: MemberExpression[423,510]
                    object: MemberExpression[423,495]
                      object: MemberExpression[423,491]
                        object: CallExpression[423,466]
                          callee: MemberExpression[423,451] optional
                            object: MemberExpression[423,434]
                              object: MemberExpression[423,430]
                                object: Identifier[423,426] name="foo"
                                property: Identifier[427,430] name="bar"
                              property: Identifier[431,434] name="baz"
                            property: Identifier[440,451] name="doSomething"
                          arguments: Literal[452,465] value="Hello World" raw="\"Hello World\""
                        property: Identifier[488,491] name="foo"
                      property: Identifier[492,495] name="bar"
                    property: Identifier[496,510] name="doAnotherThing"
                  arguments[0]: Literal[511,516] value="Foo" raw="\"Foo\""
                  arguments[1]: ObjectExpression[518,530]
                    properties: Property[520,528] kind="init"
                      key: Identifier[520,523] name="foo"
                      value: Identifier[525,528] name="bar"
                property: Identifier[536,550] name="doOneMoreThing"
              arguments: Identifier[551,557] name="config"
            property: Identifier[563,566] name="bar"
          property: Identifier[567,570] name="run"
        arguments: ArrowFunctionExpression[571,595] expression
          body: CallExpression[577,595]
            callee: MemberExpression[577,588]
              object: Identifier[577,584] name="console"
              property: Identifier[585,588] name="log"
            arguments: Literal[589,594] value="Bar" raw="\"Bar\""
  body[4]: ExpressionStatement[599,767]
    expression: ChainExpression[599,766]
      expression: CallExpression[599,766]
        callee: MemberExpression[599,740]
          object: CallExpression[599,721]
            callee: MemberExpression[599,700] optional
              object: CallExpression[599,680]
                callee: MemberExpression[599,665]
                  object: ConditionalExpression[600,635]
                    test: Identifier[600,613] name="somethingGood"
                    consequent: Identifier[616,624] name="thisIsIt"
                    alternate: Identifier[627,635] name="maybeNot"
                  property: Identifier[654,665] name="doSomething"
                arguments: Literal[666,679] value="Hello World" raw="\"Hello World\""
              property: Identifier[686,700] name="doAnotherThing"
            arguments[0]: Literal[701,706] value="Foo" raw="\"Foo\""
            arguments[1]: ObjectExpression[708,720]
              properties: Property[710,718] kind="init"
                key: Identifier[710,713] name="foo"
                value: Identifier[715,718] name="bar"
          property: Identifier[737,740] name="run"
        arguments: ArrowFunctionExpression[741,765] expression
          body: CallExpression[747,765]
            callee: MemberExpression[747,758]
              object: Identifier[747,754] name="console"
              property: Identifier[755,758] name="log"
            arguments: Literal[759,764] value="Bar" raw="\"Bar\""
```

## prints {"mode":"beautify"}: code

```
function foo() {
  return a.b().c()?.d();
}

fooBar.doSomething("Hello World").doAnotherThing("Foo", { foo: bar })
  .doOneMoreThing(config)
  ?.run(() => console.log("Bar"));

bigDeal.doSomething("Hello World")?.doAnotherThing("Foo", { foo: bar })
  .doOneMoreThing(config)
  ?.run(() => console.log("Bar"));

foo.bar.baz?.doSomething("Hello World").foo.bar.doAnotherThing("Foo", {
  foo: bar,
})
  .doOneMoreThing(config)
  ?.bar
  .run(() => console.log("Bar"));

(somethingGood ? thisIsIt : maybeNot).doSomething("Hello World")
  ?.doAnotherThing("Foo", { foo: bar })
  .run(() => console.log("Bar"));
```

## prints {"mode":"minify"}: code

```
function foo(){return a.b().c()?.d()}fooBar.doSomething("Hello World").doAnotherThing("Foo",{foo:bar}).doOneMoreThing(config)?.run(()=>console.log("Bar"));bigDeal.doSomething("Hello World")?.doAnotherThing("Foo",{foo:bar}).doOneMoreThing(config)?.run(()=>console.log("Bar"));foo.bar.baz?.doSomething("Hello World").foo.bar.doAnotherThing("Foo",{foo:bar}).doOneMoreThing(config)?.bar.run(()=>console.log("Bar"));(somethingGood?thisIsIt:maybeNot).doSomething("Hello World")?.doAnotherThing("Foo",{foo:bar}).run(()=>console.log("Bar"));
```

## prints {"mode":"copy"}: code

```
function foo() {
  return a
    .b()
    .c()
    // Comment
    ?.d()
}

fooBar
  .doSomething("Hello World")
  .doAnotherThing("Foo", { foo: bar })

  // App configuration.
  .doOneMoreThing(config)

  ?.run(() => console.log("Bar"));

bigDeal

  .doSomething("Hello World")

  // Hello world
  ?.doAnotherThing("Foo", { foo: bar })

  // App configuration.
  .doOneMoreThing(config)

  ?.run(() => console.log("Bar"));

foo.bar.baz

  ?.doSomething("Hello World")

  // Hello world
  .foo.bar.doAnotherThing("Foo", { foo: bar })

  .doOneMoreThing(config)
  ?.bar.run(() => console.log("Bar"));

(somethingGood ? thisIsIt : maybeNot)

// Hello world
.doSomething("Hello World")

  ?.doAnotherThing("Foo", { foo: bar }) // Run this
  .run(() => console.log("Bar")); // Do this

```
