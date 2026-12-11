## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[4,6] {[7,8] name[11,15] ([15,16] name[21,30] ,[30,31] name[36,57] ,[57,58] name[63,64] .[64,65] name[65,69] ([69,70] name[70,77] )[77,78] ,[78,79] name[84,85] .[85,86] name[86,90] )[93,94] ;[94,95] name[99,103] ([103,104] name[109,132] ([132,133] name[133,136] )[136,137] ,[137,138] name[143,145] .[145,146] name[146,151] ([151,152] name[159,163] ([163,164] name[173,192] ([192,193] name[193,202] )[202,203] ,[203,204] name[213,215] .[215,216] name[216,223] ([223,224] name[224,237] )[237,238] )[245,246] )[251,252] )[255,256] ([256,257] )[257,258] .[263,264] name[264,268] ([268,269] name[269,284] ([284,285] name[285,291] ,[291,292] name[293,296] )[296,297] )[297,298] .[303,304] catch[304,309] ([309,310] ([310,311] name[311,314] )[314,315] =>[316,318] {[319,320] name[327,333] .[333,334] name[334,339] ([339,340] name[349,353] ([353,354] name[365,366] .[366,367] name[367,379] ([379,380] name[380,383] .[383,384] name[384,389] )[389,390] ,[390,391] name[402,403] .[403,404] name[404,413] ([413,414] name[414,422] ([422,423] name[423,426] .[426,427] name[427,434] )[434,435] )[435,436] )[445,446] )[453,454] ;[454,455] name[462,469] .[469,470] name[470,474] ([474,475] num[475,476] )[476,477] ;[477,478] }[483,484] )[484,485] ;[485,486] name[490,494] ([494,495] name[500,509] .[509,510] name[510,532] ([532,533] [[533,534] [[534,535] name[535,541] ][541,542] ][542,543] )[543,544] ,[544,545] name[550,551] .[551,552] name[552,563] )[566,567] ;[567,568] name[572,577] ([577,578] name[583,587] ([587,588] name[595,607] ,[607,608] name[615,616] .[616,617] name[617,624] ([624,625] name[625,631] .[631,632] name[632,644] )[644,645] ,[645,646] name[653,655] .[655,656] name[656,666] )[671,672] )[675,676] ;[676,677] }[678,679] )[679,680] ([680,681] )[681,682] ;[682,683] end=684
```

## parses: tree

```
Program[0,684] sourceType="module"
  body: ExpressionStatement[0,683]
    expression: CallExpression[0,682]
      callee: ArrowFunctionExpression[1,679]
        body: BlockStatement[7,679]
          body[0]: ExpressionStatement[11,95]
            expression: CallExpression[11,94]
              callee: Identifier[11,15] name="pipe"
              arguments[0]: Identifier[21,30] name="timelines"
              arguments[1]: Identifier[36,57] name="everyCommitTimestamps"
              arguments[2]: CallExpression[63,78]
                callee: MemberExpression[63,69]
                  object: Identifier[63,64] name="A"
                  property: Identifier[65,69] name="sort"
                arguments: Identifier[70,77] name="ordDate"
              arguments[3]: MemberExpression[84,90]
                object: Identifier[84,85] name="A"
                property: Identifier[86,90] name="head"
          body[1]: ExpressionStatement[99,486]
            expression: CallExpression[99,485]
              callee: MemberExpression[99,309]
                object: CallExpression[99,298]
                  callee: MemberExpression[99,268]
                    object: CallExpression[99,258]
                      callee: CallExpression[99,256]
                        callee: Identifier[99,103] name="pipe"
                        arguments[0]: CallExpression[109,137]
                          callee: Identifier[109,132] name="serviceEventFromMessage"
                          arguments: Identifier[133,136] name="msg"
                        arguments[1]: CallExpression[143,252]
                          callee: MemberExpression[143,151]
                            object: Identifier[143,145] name="TE"
                            property: Identifier[146,151] name="chain"
                          arguments: CallExpression[159,246]
                            callee: Identifier[159,163] name="flow"
                            arguments[0]: CallExpression[173,203]
                              callee: Identifier[173,192] name="publishServiceEvent"
                              arguments: Identifier[193,202] name="analytics"
                            arguments[1]: CallExpression[213,238]
                              callee: MemberExpression[213,223]
                                object: Identifier[213,215] name="TE"
                                property: Identifier[216,223] name="mapLeft"
                              arguments: Identifier[224,237] name="nackFromError"
                    property: Identifier[264,268] name="then"
                  arguments: CallExpression[269,297]
                    callee: Identifier[269,284] name="messageResponse"
                    arguments[0]: Identifier[285,291] name="logger"
                    arguments[1]: Identifier[293,296] name="msg"
                property: Identifier[304,309] name="catch"
              arguments: ArrowFunctionExpression[310,484]
                params: Identifier[311,314] name="err"
                body: BlockStatement[319,484]
                  body[0]: ExpressionStatement[327,455]
                    expression: CallExpression[327,454]
                      callee: MemberExpression[327,339]
                        object: Identifier[327,333] name="logger"
                        property: Identifier[334,339] name="error"
                      arguments: CallExpression[349,446]
                        callee: Identifier[349,353] name="pipe"
                        arguments[0]: CallExpression[365,390]
                          callee: MemberExpression[365,379]
                            object: Identifier[365,366] name="O"
                            property: Identifier[367,379] name="fromNullable"
                          arguments: MemberExpression[380,389]
                            object: Identifier[380,383] name="err"
                            property: Identifier[384,389] name="stack"
                        arguments[1]: CallExpression[402,436]
                          callee: MemberExpression[402,413]
                            object: Identifier[402,403] name="O"
                            property: Identifier[404,413] name="getOrElse"
                          arguments: CallExpression[414,435]
                            callee: Identifier[414,422] name="constant"
                            arguments: MemberExpression[423,434]
                              object: Identifier[423,426] name="err"
                              property: Identifier[427,434] name="message"
                  body[1]: ExpressionStatement[462,478]
                    expression: CallExpression[462,477]
                      callee: MemberExpression[462,474]
                        object: Identifier[462,469] name="process"
                        property: Identifier[470,474] name="exit"
                      arguments: Literal[475,476] value=1 raw="1"
          body[2]: ExpressionStatement[490,568]
            expression: CallExpression[490,567]
              callee: Identifier[490,494] name="pipe"
              arguments[0]: CallExpression[500,544]
                callee: MemberExpression[500,532]
                  object: Identifier[500,509] name="Changelog"
                  property: Identifier[510,532] name="timestampOfFirstCommit"
                arguments: ArrayExpression[533,543]
                  elements: ArrayExpression[534,542]
                    elements: Identifier[535,541] name="commit"
              arguments[1]: MemberExpression[550,563]
                object: Identifier[550,551] name="O"
                property: Identifier[552,563] name="toUndefined"
          body[3]: ExpressionStatement[572,677]
            expression: CallExpression[572,676]
              callee: Identifier[572,577] name="chain"
              arguments: CallExpression[583,672]
                callee: Identifier[583,587] name="flow"
                arguments[0]: Identifier[595,607] name="getUploadUrl"
                arguments[1]: CallExpression[615,645]
                  callee: MemberExpression[615,624]
                    object: Identifier[615,616] name="E"
                    property: Identifier[617,624] name="mapLeft"
                  arguments: MemberExpression[625,644]
                    object: Identifier[625,631] name="Errors"
                    property: Identifier[632,644] name="unknownError"
                arguments[2]: MemberExpression[653,666]
                  object: Identifier[653,655] name="TE"
                  property: Identifier[656,666] name="fromEither"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    pipe(timelines, everyCommitTimestamps, A.sort(ordDate), A.head);
    pipe(
      serviceEventFromMessage(msg),
      TE.chain(flow(publishServiceEvent(analytics), TE.mapLeft(nackFromError)))
    )()
      .then(messageResponse(logger, msg))
      .catch(
      err => {
        logger.error(
          pipe(O.fromNullable(err.stack), O.getOrElse(constant(err.message)))
        );
        process.exit(1);
      }
    );
    pipe(Changelog.timestampOfFirstCommit([[commit]]), O.toUndefined);
    chain(flow(getUploadUrl, E.mapLeft(Errors.unknownError), TE.fromEither));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{pipe(timelines,everyCommitTimestamps,A.sort(ordDate),A.head);pipe(serviceEventFromMessage(msg),TE.chain(flow(publishServiceEvent(analytics),TE.mapLeft(nackFromError))))().then(messageResponse(logger,msg)).catch(err=>{logger.error(pipe(O.fromNullable(err.stack),O.getOrElse(constant(err.message))));process.exit(1)});pipe(Changelog.timestampOfFirstCommit([[commit]]),O.toUndefined);chain(flow(getUploadUrl,E.mapLeft(Errors.unknownError),TE.fromEither))})();
```

## prints {"mode":"copy"}: code

```
(() => {
  pipe(
    timelines,
    everyCommitTimestamps,
    A.sort(ordDate),
    A.head
  );

  pipe(
    serviceEventFromMessage(msg),
    TE.chain(
      flow(
        publishServiceEvent(analytics),
        TE.mapLeft(nackFromError)
      )
    )
  )()
    .then(messageResponse(logger, msg))
    .catch((err) => {
      logger.error(
        pipe(
          O.fromNullable(err.stack),
          O.getOrElse(constant(err.message))
        )
      );
      process.exit(1);
    });

  pipe(
    Changelog.timestampOfFirstCommit([[commit]]),
    O.toUndefined
  );

  chain(
    flow(
      getUploadUrl,
      E.mapLeft(Errors.unknownError),
      TE.fromEither
    )
  );
})();

```
