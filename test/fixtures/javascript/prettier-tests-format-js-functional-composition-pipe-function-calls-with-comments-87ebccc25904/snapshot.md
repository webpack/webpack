## tokenizes: tokens

```
comment[0,55|2,55|0,2]// ([57,58] ([58,59] )[59,60] =>[61,63] {[64,65] name[68,72] ([72,73] comment[78,111|80,111|78,80]// name[116,125] ,[125,126] name[131,152] ,[152,153] name[158,159] .[159,160] name[160,164] ([164,165] name[165,172] )[172,173] ,[173,174] name[179,180] .[180,181] name[181,185] )[188,189] ;[189,190] name[194,198] ([198,199] comment[204,237|206,237|204,206]// name[242,265] ([265,266] name[266,269] )[269,270] ,[270,271] name[276,278] .[278,279] name[279,284] ([284,285] name[292,296] ([296,297] comment[306,339|308,339|306,308]// name[348,367] ([367,368] name[368,377] )[377,378] ,[378,379] name[388,390] .[390,391] name[391,398] ([398,399] name[399,412] )[412,413] )[420,421] )[426,427] )[430,431] ([431,432] )[432,433] .[438,439] name[439,443] ([443,444] name[444,459] ([459,460] name[460,466] ,[466,467] name[468,471] )[471,472] )[472,473] .[478,479] catch[479,484] ([484,485] ([485,486] name[486,489] )[489,490] =>[491,493] {[494,495] name[502,508] .[508,509] name[509,514] ([514,515] name[524,528] ([528,529] comment[540,573|542,573|540,542]// name[584,585] .[585,586] name[586,598] ([598,599] name[599,602] .[602,603] name[603,608] )[608,609] ,[609,610] name[621,622] .[622,623] name[623,632] ([632,633] name[633,641] ([641,642] name[642,645] .[645,646] name[646,653] )[653,654] )[654,655] )[664,665] )[672,673] ;[673,674] name[681,688] .[688,689] name[689,693] ([693,694] num[694,695] )[695,696] ;[696,697] }[702,703] )[703,704] ;[704,705] name[709,713] ([713,714] comment[719,752|721,752|719,721]// name[757,766] .[766,767] name[767,789] ([789,790] [[790,791] [[791,792] name[792,798] ][798,799] ][799,800] )[800,801] ,[801,802] name[807,808] .[808,809] name[809,820] )[823,824] ;[824,825] name[829,834] ([834,835] name[840,844] ([844,845] comment[852,885|854,885|852,854]// name[892,904] ,[904,905] name[912,913] .[913,914] name[914,921] ([921,922] name[922,928] .[928,929] name[929,941] )[941,942] ,[942,943] name[950,952] .[952,953] name[953,963] )[968,969] )[972,973] ;[973,974] }[975,976] )[976,977] ([977,978] )[978,979] ;[979,980] end=981
```

## parses: tree

```
Program[0,981] sourceType="module"
  body: ExpressionStatement[57,980]
    expression: CallExpression[57,979]
      callee: ArrowFunctionExpression[58,976]
        body: BlockStatement[64,976]
          body[0]: ExpressionStatement[68,190]
            expression: CallExpression[68,189]
              callee: Identifier[68,72] name="pipe"
              arguments[0]: Identifier[116,125] name="timelines"
              arguments[1]: Identifier[131,152] name="everyCommitTimestamps"
              arguments[2]: CallExpression[158,173]
                callee: MemberExpression[158,164]
                  object: Identifier[158,159] name="A"
                  property: Identifier[160,164] name="sort"
                arguments: Identifier[165,172] name="ordDate"
              arguments[3]: MemberExpression[179,185]
                object: Identifier[179,180] name="A"
                property: Identifier[181,185] name="head"
          body[1]: ExpressionStatement[194,705]
            expression: CallExpression[194,704]
              callee: MemberExpression[194,484]
                object: CallExpression[194,473]
                  callee: MemberExpression[194,443]
                    object: CallExpression[194,433]
                      callee: CallExpression[194,431]
                        callee: Identifier[194,198] name="pipe"
                        arguments[0]: CallExpression[242,270]
                          callee: Identifier[242,265] name="serviceEventFromMessage"
                          arguments: Identifier[266,269] name="msg"
                        arguments[1]: CallExpression[276,427]
                          callee: MemberExpression[276,284]
                            object: Identifier[276,278] name="TE"
                            property: Identifier[279,284] name="chain"
                          arguments: CallExpression[292,421]
                            callee: Identifier[292,296] name="flow"
                            arguments[0]: CallExpression[348,378]
                              callee: Identifier[348,367] name="publishServiceEvent"
                              arguments: Identifier[368,377] name="analytics"
                            arguments[1]: CallExpression[388,413]
                              callee: MemberExpression[388,398]
                                object: Identifier[388,390] name="TE"
                                property: Identifier[391,398] name="mapLeft"
                              arguments: Identifier[399,412] name="nackFromError"
                    property: Identifier[439,443] name="then"
                  arguments: CallExpression[444,472]
                    callee: Identifier[444,459] name="messageResponse"
                    arguments[0]: Identifier[460,466] name="logger"
                    arguments[1]: Identifier[468,471] name="msg"
                property: Identifier[479,484] name="catch"
              arguments: ArrowFunctionExpression[485,703]
                params: Identifier[486,489] name="err"
                body: BlockStatement[494,703]
                  body[0]: ExpressionStatement[502,674]
                    expression: CallExpression[502,673]
                      callee: MemberExpression[502,514]
                        object: Identifier[502,508] name="logger"
                        property: Identifier[509,514] name="error"
                      arguments: CallExpression[524,665]
                        callee: Identifier[524,528] name="pipe"
                        arguments[0]: CallExpression[584,609]
                          callee: MemberExpression[584,598]
                            object: Identifier[584,585] name="O"
                            property: Identifier[586,598] name="fromNullable"
                          arguments: MemberExpression[599,608]
                            object: Identifier[599,602] name="err"
                            property: Identifier[603,608] name="stack"
                        arguments[1]: CallExpression[621,655]
                          callee: MemberExpression[621,632]
                            object: Identifier[621,622] name="O"
                            property: Identifier[623,632] name="getOrElse"
                          arguments: CallExpression[633,654]
                            callee: Identifier[633,641] name="constant"
                            arguments: MemberExpression[642,653]
                              object: Identifier[642,645] name="err"
                              property: Identifier[646,653] name="message"
                  body[1]: ExpressionStatement[681,697]
                    expression: CallExpression[681,696]
                      callee: MemberExpression[681,693]
                        object: Identifier[681,688] name="process"
                        property: Identifier[689,693] name="exit"
                      arguments: Literal[694,695] value=1 raw="1"
          body[2]: ExpressionStatement[709,825]
            expression: CallExpression[709,824]
              callee: Identifier[709,713] name="pipe"
              arguments[0]: CallExpression[757,801]
                callee: MemberExpression[757,789]
                  object: Identifier[757,766] name="Changelog"
                  property: Identifier[767,789] name="timestampOfFirstCommit"
                arguments: ArrayExpression[790,800]
                  elements: ArrayExpression[791,799]
                    elements: Identifier[792,798] name="commit"
              arguments[1]: MemberExpression[807,820]
                object: Identifier[807,808] name="O"
                property: Identifier[809,820] name="toUndefined"
          body[3]: ExpressionStatement[829,974]
            expression: CallExpression[829,973]
              callee: Identifier[829,834] name="chain"
              arguments: CallExpression[840,969]
                callee: Identifier[840,844] name="flow"
                arguments[0]: Identifier[892,904] name="getUploadUrl"
                arguments[1]: CallExpression[912,942]
                  callee: MemberExpression[912,921]
                    object: Identifier[912,913] name="E"
                    property: Identifier[914,921] name="mapLeft"
                  arguments: MemberExpression[922,941]
                    object: Identifier[922,928] name="Errors"
                    property: Identifier[929,941] name="unknownError"
                arguments[2]: MemberExpression[950,963]
                  object: Identifier[950,952] name="TE"
                  property: Identifier[953,963] name="fromEither"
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
// input with some comments added to avoid reformatting

(() => {
  pipe(
    // add a descriptive comment here
    timelines,
    everyCommitTimestamps,
    A.sort(ordDate),
    A.head
  );

  pipe(
    // add a descriptive comment here
    serviceEventFromMessage(msg),
    TE.chain(
      flow(
        // add a descriptive comment here
        publishServiceEvent(analytics),
        TE.mapLeft(nackFromError)
      )
    )
  )()
    .then(messageResponse(logger, msg))
    .catch((err) => {
      logger.error(
        pipe(
          // add a descriptive comment here
          O.fromNullable(err.stack),
          O.getOrElse(constant(err.message))
        )
      );
      process.exit(1);
    });

  pipe(
    // add a descriptive comment here
    Changelog.timestampOfFirstCommit([[commit]]),
    O.toUndefined
  );

  chain(
    flow(
      // add a descriptive comment here
      getUploadUrl,
      E.mapLeft(Errors.unknownError),
      TE.fromEither
    )
  );
})();

```
